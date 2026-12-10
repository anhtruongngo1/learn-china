import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import type {
  AppSettings,
  ExerciseSet,
  PracticeRecord,
  SyncableUserData,
  TtsRate,
  VocabWord,
} from '../types';
import { DEFAULT_GEMINI_MODEL, PRESET_GEMINI_MODELS, getEnvGeminiKey } from '../services/gemini';
import {
  fetchUserCloudData,
  isFirebaseConfigured,
  loginWithEmail,
  loginWithGoogle,
  logoutFirebase,
  registerWithEmail,
  saveUserCloudData,
  subscribeAuth,
} from '../services/firebase';
import { setDefaultTtsRate } from '../services/tts';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

const STORAGE_KEYS = {
  SETTINGS: 'hanyu30_settings_v1',
  USER_DATA: 'hanyu30_userdata_v1',
};

const DEFAULT_SETTINGS: AppSettings = {
  theme: 'light',
  ttsRate: 1.0,
  geminiApiKey: '',
  geminiModel: DEFAULT_GEMINI_MODEL,
  availableModels: [...PRESET_GEMINI_MODELS],
};

const EMPTY_USER_DATA: SyncableUserData = {
  customExercises: [],
  practiceHistory: [],
  customVocab: [],
  completedLessons: [],
  masteredVocabIds: [],
  completedDailyDays: [],
  updatedAt: 0,
};

function loadLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return { ...fallback, ...JSON.parse(raw) };
  } catch {
    return fallback;
  }
}

function mergeSyncableData(local: SyncableUserData, cloud: SyncableUserData): SyncableUserData {
  const mergeById = <T extends { id: string }>(a: T[], b: T[]): T[] => {
    const map = new Map<string, T>();
    for (const item of a) map.set(item.id, item);
    for (const item of b) map.set(item.id, item);
    return Array.from(map.values());
  };

  return {
    customExercises: mergeById(local.customExercises || [], cloud.customExercises || []),
    practiceHistory: mergeById(local.practiceHistory || [], cloud.practiceHistory || [])
      .sort((x, y) => y.completedAt - x.completedAt)
      .slice(0, 200),
    customVocab: mergeById(local.customVocab || [], cloud.customVocab || []),
    completedLessons: Array.from(new Set([...(local.completedLessons || []), ...(cloud.completedLessons || [])])),
    masteredVocabIds: Array.from(new Set([...(local.masteredVocabIds || []), ...(cloud.masteredVocabIds || [])])),
    completedDailyDays: Array.from(
      new Set([...(local.completedDailyDays || []), ...(cloud.completedDailyDays || [])])
    ).sort((a, b) => a - b),
    updatedAt: Date.now(),
  };
}

export type SyncStatus = 'idle' | 'syncing' | 'synced' | 'error' | 'offline';

interface AppContextValue {
  // Base vocabulary loaded from /data/vocab-hanyu30.json
  baseVocab: VocabWord[];
  vocabLoading: boolean;
  allVocab: VocabWord[];

  // Settings
  settings: AppSettings;
  updateSettings: (partial: Partial<AppSettings>) => void;
  toggleTheme: () => void;
  setTtsRate: (rate: TtsRate) => void;
  effectiveGeminiKey: string;
  hasEnvGeminiKey: boolean;

  // User data (synced)
  userData: SyncableUserData;
  masteredSet: Set<string>;
  completedLessonSet: Set<string>;
  completedDailyDaySet: Set<number>;

  toggleLessonCompleted: (lessonId: string) => void;
  toggleVocabMastered: (vocabId: string) => void;
  markVocabIdsMastered: (vocabIds: string[], mastered: boolean) => void;
  completeDailyDay: (dayNumber: number, dayWordIds: string[]) => void;
  toggleDailyDayCompleted: (dayNumber: number) => void;
  addCustomVocab: (words: VocabWord[]) => void;
  deleteCustomVocab: (id: string) => void;
  saveCustomExercise: (exercise: ExerciseSet) => void;
  deleteCustomExercise: (id: string) => void;
  addPracticeRecord: (record: PracticeRecord) => void;
  exportBackupJson: () => string;
  importBackupJson: (jsonStr: string) => void;
  resetAllLocalData: () => void;

  // Firebase Auth & Sync
  firebaseConfigured: boolean;
  user: User | null;
  authLoading: boolean;
  syncStatus: SyncStatus;
  lastSyncedAt: number | null;
  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  signInGoogle: () => Promise<void>;
  signInEmail: (email: string, password: string) => Promise<void>;
  signUpEmail: (email: string, password: string) => Promise<void>;
  signOutUser: () => Promise<void>;
  syncNow: () => Promise<void>;

  // PWA install
  canInstallPwa: boolean;
  isPwaInstalled: boolean;
  triggerInstallPwa: () => Promise<'accepted' | 'dismissed' | 'unavailable'>;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [baseVocab, setBaseVocab] = useState<VocabWord[]>([]);
  const [vocabLoading, setVocabLoading] = useState(true);

  const [settings, setSettings] = useState<AppSettings>(() => {
    const loaded = loadLocal<AppSettings>(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS);
    // Respect OS theme on very first launch if nothing saved
    if (!localStorage.getItem(STORAGE_KEYS.SETTINGS) && typeof window !== 'undefined') {
      const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
      loaded.theme = prefersDark ? 'dark' : 'light';
    }
    return loaded;
  });

  const [userData, setUserData] = useState<SyncableUserData>(() =>
    loadLocal<SyncableUserData>(STORAGE_KEYS.USER_DATA, EMPTY_USER_DATA)
  );

  // Auth & Cloud sync state
  const firebaseConfigured = isFirebaseConfigured();
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(firebaseConfigured);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('idle');
  const [lastSyncedAt, setLastSyncedAt] = useState<number | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const syncTimerRef = useRef<number | null>(null);
  const isHydratingCloudRef = useRef(false);

  // PWA install prompt
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isPwaInstalled, setIsPwaInstalled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia?.('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true
    );
  });

  // Load offline static vocabulary JSON
  useEffect(() => {
    let active = true;
    fetch('/data/vocab-hanyu30.json')
      .then((res) => {
        if (!res.ok) throw new Error('Không thể tải kho từ vựng');
        return res.json();
      })
      .then((data: VocabWord[]) => {
        if (active && Array.isArray(data)) {
          setBaseVocab(data);
        }
      })
      .catch((err) => {
        console.error('Lỗi tải vocab-hanyu30.json:', err);
      })
      .finally(() => {
        if (active) setVocabLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  // Apply theme & TTS rate
  useEffect(() => {
    document.documentElement.classList.toggle('dark', settings.theme === 'dark');
    setDefaultTtsRate(settings.ttsRate);
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch {
      // ignore quota error
    }
  }, [settings]);

  // Persist userData to localStorage & debounced cloud push
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(userData));
    } catch {
      // ignore quota error
    }

    if (!user || isHydratingCloudRef.current) return;
    if (!navigator.onLine) {
      setSyncStatus('offline');
      return;
    }

    if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
    syncTimerRef.current = window.setTimeout(async () => {
      try {
        setSyncStatus('syncing');
        await saveUserCloudData(user.uid, userData);
        setSyncStatus('synced');
        setLastSyncedAt(Date.now());
      } catch (e) {
        console.error('Cloud sync error:', e);
        setSyncStatus('error');
      }
    }, 1200);

    return () => {
      if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
    };
  }, [userData, user]);

  // Subscribe Firebase auth
  useEffect(() => {
    const unsub = subscribeAuth(async (fbUser) => {
      setUser(fbUser);
      setAuthLoading(false);

      if (fbUser) {
        try {
          setSyncStatus('syncing');
          isHydratingCloudRef.current = true;
          const cloudData = await fetchUserCloudData(fbUser.uid);
          if (cloudData) {
            setUserData((localPrev) => {
              const merged = mergeSyncableData(localPrev, cloudData);
              saveUserCloudData(fbUser.uid, merged).catch(() => {});
              return merged;
            });
          } else {
            // Upload local data on first cloud login
            const currentLocal = loadLocal<SyncableUserData>(STORAGE_KEYS.USER_DATA, EMPTY_USER_DATA);
            await saveUserCloudData(fbUser.uid, currentLocal);
          }
          setSyncStatus('synced');
          setLastSyncedAt(Date.now());
        } catch (err) {
          console.error('Initial cloud merge failed:', err);
          setSyncStatus(navigator.onLine ? 'error' : 'offline');
        } finally {
          window.setTimeout(() => {
            isHydratingCloudRef.current = false;
          }, 300);
        }
      } else {
        setSyncStatus('idle');
      }
    });
    return () => unsub();
  }, []);

  // PWA install listeners
  useEffect(() => {
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onAppInstalled = () => {
      setIsPwaInstalled(true);
      setDeferredPrompt(null);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  const updateSettings = useCallback((partial: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...partial }));
  }, []);

  const toggleTheme = useCallback(() => {
    setSettings((prev) => ({ ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' }));
  }, []);

  const setTtsRate = useCallback((rate: TtsRate) => {
    setSettings((prev) => ({ ...prev, ttsRate: rate }));
  }, []);

  const updateUserData = useCallback((updater: (prev: SyncableUserData) => SyncableUserData) => {
    setUserData((prev) => ({ ...updater(prev), updatedAt: Date.now() }));
  }, []);

  const toggleLessonCompleted = useCallback(
    (lessonId: string) => {
      updateUserData((prev) => {
        const exists = prev.completedLessons.includes(lessonId);
        return {
          ...prev,
          completedLessons: exists
            ? prev.completedLessons.filter((id) => id !== lessonId)
            : [...prev.completedLessons, lessonId],
        };
      });
    },
    [updateUserData]
  );

  const toggleVocabMastered = useCallback(
    (vocabId: string) => {
      updateUserData((prev) => {
        const exists = prev.masteredVocabIds.includes(vocabId);
        return {
          ...prev,
          masteredVocabIds: exists
            ? prev.masteredVocabIds.filter((id) => id !== vocabId)
            : [...prev.masteredVocabIds, vocabId],
        };
      });
    },
    [updateUserData]
  );

  const markVocabIdsMastered = useCallback(
    (vocabIds: string[], mastered: boolean) => {
      updateUserData((prev) => {
        const set = new Set(prev.masteredVocabIds);
        vocabIds.forEach((id) => {
          if (mastered) set.add(id);
          else set.delete(id);
        });
        return { ...prev, masteredVocabIds: Array.from(set) };
      });
    },
    [updateUserData]
  );

  const completeDailyDay = useCallback(
    (dayNumber: number, dayWordIds: string[]) => {
      updateUserData((prev) => {
        const mastered = new Set(prev.masteredVocabIds);
        dayWordIds.forEach((id) => mastered.add(id));
        const days = new Set(prev.completedDailyDays);
        days.add(dayNumber);
        return {
          ...prev,
          masteredVocabIds: Array.from(mastered),
          completedDailyDays: Array.from(days).sort((a, b) => a - b),
        };
      });
    },
    [updateUserData]
  );

  const toggleDailyDayCompleted = useCallback(
    (dayNumber: number) => {
      updateUserData((prev) => {
        const exists = prev.completedDailyDays.includes(dayNumber);
        return {
          ...prev,
          completedDailyDays: exists
            ? prev.completedDailyDays.filter((d) => d !== dayNumber)
            : [...prev.completedDailyDays, dayNumber].sort((a, b) => a - b),
        };
      });
    },
    [updateUserData]
  );

  const addCustomVocab = useCallback(
    (words: VocabWord[]) => {
      updateUserData((prev) => {
        const existingHanzi = new Set(prev.customVocab.map((w) => w.hanzi));
        const filtered = words.filter((w) => !existingHanzi.has(w.hanzi));
        return {
          ...prev,
          customVocab: [...filtered, ...prev.customVocab],
        };
      });
    },
    [updateUserData]
  );

  const deleteCustomVocab = useCallback(
    (id: string) => {
      updateUserData((prev) => ({
        ...prev,
        customVocab: prev.customVocab.filter((w) => w.id !== id),
      }));
    },
    [updateUserData]
  );

  const saveCustomExercise = useCallback(
    (exercise: ExerciseSet) => {
      updateUserData((prev) => {
        const idx = prev.customExercises.findIndex((e) => e.id === exercise.id);
        const list = [...prev.customExercises];
        if (idx >= 0) {
          list[idx] = { ...exercise, updatedAt: Date.now() };
        } else {
          list.unshift({ ...exercise, createdAt: exercise.createdAt || Date.now() });
        }
        return { ...prev, customExercises: list };
      });
    },
    [updateUserData]
  );

  const deleteCustomExercise = useCallback(
    (id: string) => {
      updateUserData((prev) => ({
        ...prev,
        customExercises: prev.customExercises.filter((e) => e.id !== id),
      }));
    },
    [updateUserData]
  );

  const addPracticeRecord = useCallback(
    (record: PracticeRecord) => {
      updateUserData((prev) => ({
        ...prev,
        practiceHistory: [record, ...prev.practiceHistory].slice(0, 200),
      }));
    },
    [updateUserData]
  );

  const exportBackupJson = useCallback(() => {
    return JSON.stringify(
      {
        app: 'hanyu-30-pwa',
        version: 1,
        exportedAt: new Date().toISOString(),
        settings: {
          theme: settings.theme,
          ttsRate: settings.ttsRate,
          geminiModel: settings.geminiModel,
        },
        userData,
      },
      null,
      2
    );
  }, [settings, userData]);

  const importBackupJson = useCallback((jsonStr: string) => {
    const parsed = JSON.parse(jsonStr);
    const incoming: SyncableUserData = parsed.userData ? parsed.userData : parsed;
    if (!incoming || typeof incoming !== 'object') {
      throw new Error('File sao lưu không hợp lệ.');
    }
    setUserData((prev) => mergeSyncableData(prev, { ...EMPTY_USER_DATA, ...incoming }));
    if (parsed.settings) {
      setSettings((prev) => ({
        ...prev,
        theme: parsed.settings.theme || prev.theme,
        ttsRate: parsed.settings.ttsRate || prev.ttsRate,
        geminiModel: parsed.settings.geminiModel || prev.geminiModel,
      }));
    }
  }, []);

  const resetAllLocalData = useCallback(() => {
    setUserData({ ...EMPTY_USER_DATA, updatedAt: Date.now() });
  }, []);

  const signInGoogle = useCallback(async () => {
    await loginWithGoogle();
    setAuthModalOpen(false);
  }, []);

  const signInEmail = useCallback(async (email: string, password: string) => {
    await loginWithEmail(email, password);
    setAuthModalOpen(false);
  }, []);

  const signUpEmail = useCallback(async (email: string, password: string) => {
    await registerWithEmail(email, password);
    setAuthModalOpen(false);
  }, []);

  const signOutUser = useCallback(async () => {
    await logoutFirebase();
  }, []);

  const syncNow = useCallback(async () => {
    if (!user) return;
    if (!navigator.onLine) {
      setSyncStatus('offline');
      return;
    }
    try {
      setSyncStatus('syncing');
      const cloud = await fetchUserCloudData(user.uid);
      const merged = cloud ? mergeSyncableData(userData, cloud) : userData;
      isHydratingCloudRef.current = true;
      setUserData(merged);
      await saveUserCloudData(user.uid, merged);
      setSyncStatus('synced');
      setLastSyncedAt(Date.now());
    } catch {
      setSyncStatus('error');
    } finally {
      window.setTimeout(() => {
        isHydratingCloudRef.current = false;
      }, 300);
    }
  }, [user, userData]);

  const triggerInstallPwa = useCallback(async (): Promise<'accepted' | 'dismissed' | 'unavailable'> => {
    if (!deferredPrompt) return 'unavailable';
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
      setIsPwaInstalled(true);
    }
    return outcome;
  }, [deferredPrompt]);

  const allVocab = useMemo(
    () => [...baseVocab, ...userData.customVocab],
    [baseVocab, userData.customVocab]
  );

  const masteredSet = useMemo(() => new Set(userData.masteredVocabIds), [userData.masteredVocabIds]);
  const completedLessonSet = useMemo(() => new Set(userData.completedLessons), [userData.completedLessons]);
  const completedDailyDaySet = useMemo(() => new Set(userData.completedDailyDays), [userData.completedDailyDays]);

  const hasEnvGeminiKey = Boolean(getEnvGeminiKey());
  const effectiveGeminiKey = settings.geminiApiKey.trim() || getEnvGeminiKey();

  const value: AppContextValue = {
    baseVocab,
    vocabLoading,
    allVocab,
    settings,
    updateSettings,
    toggleTheme,
    setTtsRate,
    effectiveGeminiKey,
    hasEnvGeminiKey,
    userData,
    masteredSet,
    completedLessonSet,
    completedDailyDaySet,
    toggleLessonCompleted,
    toggleVocabMastered,
    markVocabIdsMastered,
    completeDailyDay,
    toggleDailyDayCompleted,
    addCustomVocab,
    deleteCustomVocab,
    saveCustomExercise,
    deleteCustomExercise,
    addPracticeRecord,
    exportBackupJson,
    importBackupJson,
    resetAllLocalData,
    firebaseConfigured,
    user,
    authLoading,
    syncStatus,
    lastSyncedAt,
    authModalOpen,
    setAuthModalOpen,
    signInGoogle,
    signInEmail,
    signUpEmail,
    signOutUser,
    syncNow,
    canInstallPwa: Boolean(deferredPrompt),
    isPwaInstalled,
    triggerInstallPwa,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
