import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  FastForward,
  Layers,
  List,
  Loader2,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ALL_HSK_LEVELS, HSK30_GROUPS, formatHskLabel, getHskGroupKey } from '../data/hsk30';
import type { BookNumber, HskLevel, VocabWord } from '../types';
import { VocabCardList } from '../components/VocabCardList';
import { FlashcardDeck } from '../components/FlashcardDeck';
import { VocabQuiz } from '../components/VocabQuiz';
import { stripPinyinTones, stripVietnameseTones } from '../utils/text';
import { generateVocabWithAI } from '../services/gemini';

const WORDS_PER_DAY = 30;
type HskGroupKey = 'all' | '1' | '2' | '3' | '4' | '5' | '6' | '7-9';

export const VocabularyPage: React.FC = () => {
  const {
    baseVocab,
    allVocab,
    vocabLoading,
    masteredSet,
    completedDailyDaySet,
    completeDailyDay,
    toggleDailyDayCompleted,
    addCustomVocab,
    effectiveGeminiKey,
    settings,
  } = useApp();

  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as 'curriculum' | 'daily' | 'review') || 'curriculum';
  const initialHskParam = (searchParams.get('hsk') as HskGroupKey) || '4';
  const initialDayParam = Number(searchParams.get('day') || '0');

  const [activeTab, setActiveTab] = useState<'curriculum' | 'daily' | 'review'>(initialTab);

  // Sync URL query params
  useEffect(() => {
    const t = searchParams.get('tab');
    if (t === 'daily' || t === 'review' || t === 'curriculum') {
      setActiveTab(t);
    }
    const d = Number(searchParams.get('day') || '0');
    if (d > 0) setCurrentDay(d);
    const h = searchParams.get('hsk') as HskGroupKey | null;
    if (h && ['all', '1', '2', '3', '4', '5', '6', '7-9'].includes(h)) {
      setSelectedHskGroup(h);
    }
  }, [searchParams]);

  // ==================== TAB 1 STATE: THEO CẤP HSK 3.0 ====================
  const [selectedHskGroup, setSelectedHskGroup] = useState<HskGroupKey>(
    ['all', '1', '2', '3', '4', '5', '6', '7-9'].includes(initialHskParam) ? initialHskParam : '4'
  );
  const [selectedLesson, setSelectedLesson] = useState<number>(0);
  const [masteryFilter, setMasteryFilter] = useState<'all' | 'unmastered' | 'mastered'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [hidePinyin, setHidePinyin] = useState(false);
  const [curriculumView, setCurriculumView] = useState<'list' | 'flashcard' | 'quiz'>('list');

  // Add manual / AI modal
  const [showAddModal, setShowAddModal] = useState(false);
  const [showAiModal, setShowAiModal] = useState(false);

  // Manual form
  const [mHanzi, setMHanzi] = useState('');
  const [mPinyin, setMPinyin] = useState('');
  const [mHanViet, setMHanViet] = useState('');
  const [mPos, setMPos] = useState('Danh từ');
  const [mHsk, setMHsk] = useState<HskLevel>(4);
  const [mMeaning, setMMeaning] = useState('');
  const [mExZh, setMExZh] = useState('');
  const [mExPy, setMExPy] = useState('');
  const [mExVi, setMExVi] = useState('');

  // AI vocab expansion form
  const [aiTopic, setAiTopic] = useState('Giao tiếp công sở & Từ gần nghĩa HSK 4');
  const [aiHsk, setAiHsk] = useState<HskLevel>(4);
  const [aiCount, setAiCount] = useState(10);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiStatus, setAiStatus] = useState('');
  const [aiError, setAiError] = useState('');

  // ==================== TAB 2 STATE: DAILY 30 WORDS (HSK 1 -> HSK 9) ====================
  const totalDays = Math.max(1, Math.ceil(baseVocab.length / WORDS_PER_DAY));
  const dailyChunks = useMemo(() => {
    const chunks: { day: number; words: VocabWord[]; hskRange: string; firstHsk: HskLevel }[] = [];
    for (let d = 1; d <= totalDays; d++) {
      const slice = baseVocab.slice((d - 1) * WORDS_PER_DAY, d * WORDS_PER_DAY);
      if (!slice.length) continue;
      const first = slice[0];
      const last = slice[slice.length - 1];
      const hskRange =
        first.hsk === last.hsk
          ? `${formatHskLabel(first.hsk)} (Bài ${first.lesson}–${last.lesson})`
          : `${formatHskLabel(first.hsk)} → ${formatHskLabel(last.hsk)}`;
      chunks.push({ day: d, words: slice, hskRange, firstHsk: first.hsk });
    }
    return chunks;
  }, [baseVocab, totalDays]);

  const hskStartDays = useMemo(() => {
    return HSK30_GROUPS.map((g) => {
      const levelSet = new Set(g.levels);
      const found = dailyChunks.find((c) => c.words.some((w) => levelSet.has(w.hsk)));
      return { key: g.key, label: g.label, startDay: found?.day || 1 };
    });
  }, [dailyChunks]);

  const nextUnfinishedDay = useMemo(() => {
    for (let d = 1; d <= totalDays; d++) {
      if (!completedDailyDaySet.has(d)) return d;
    }
    return 1;
  }, [totalDays, completedDailyDaySet]);

  const [currentDay, setCurrentDay] = useState<number>(initialDayParam > 0 ? initialDayParam : 1);
  const [dailyView, setDailyView] = useState<'list' | 'flashcard' | 'quiz'>('list');
  const [showDayGrid, setShowDayGrid] = useState(true);

  const activeDayChunk = dailyChunks[Math.min(currentDay - 1, Math.max(0, dailyChunks.length - 1))];

  // ==================== TAB 3 STATE: REVIEW LEARNED DAYS ====================
  const learnedOrInProgressDays = useMemo(() => {
    return dailyChunks
      .map((chunk) => {
        const masteredCount = chunk.words.filter((w) => masteredSet.has(w.id)).length;
        const isDone = completedDailyDaySet.has(chunk.day) || (chunk.words.length > 0 && masteredCount === chunk.words.length);
        const isInProgress = !isDone && masteredCount > 0;
        return {
          ...chunk,
          masteredCount,
          isDone,
          isInProgress,
        };
      })
      .filter((d) => d.isDone || d.isInProgress);
  }, [dailyChunks, masteredSet, completedDailyDaySet]);

  const [selectedReviewDays, setSelectedReviewDays] = useState<number[]>([]);
  const [onlyUnmasteredReview, setOnlyUnmasteredReview] = useState(false);
  const [reviewMode, setReviewMode] = useState<'quiz' | 'flashcard'>('quiz');
  const [showAllDaysPicker, setShowAllDaysPicker] = useState(false);

  useEffect(() => {
    if (activeTab === 'review' && selectedReviewDays.length === 0 && learnedOrInProgressDays.length > 0) {
      setSelectedReviewDays(learnedOrInProgressDays.map((d) => d.day));
    }
  }, [activeTab, learnedOrInProgressDays, selectedReviewDays.length]);

  const reviewPool = useMemo(() => {
    const daySet = new Set(selectedReviewDays);
    const words = dailyChunks
      .filter((c) => daySet.has(c.day))
      .flatMap((c) => c.words);
    if (onlyUnmasteredReview) {
      return words.filter((w) => !masteredSet.has(w.id));
    }
    return words;
  }, [dailyChunks, selectedReviewDays, onlyUnmasteredReview, masteredSet]);

  // ==================== FILTERED CURRICULUM WORDS ====================
  const countByGroup = useMemo(() => {
    const map: Record<string, number> = {};
    allVocab.forEach((w) => {
      const k = getHskGroupKey(w.hsk);
      map[k] = (map[k] || 0) + 1;
    });
    return map;
  }, [allVocab]);

  const availableLessonsInGroup = useMemo(() => {
    const set = new Set<number>();
    allVocab
      .filter((w) => selectedHskGroup === 'all' || getHskGroupKey(w.hsk) === selectedHskGroup)
      .forEach((w) => set.add(w.lesson));
    return Array.from(set).sort((a, b) => a - b);
  }, [allVocab, selectedHskGroup]);

  const filteredCurriculumWords = useMemo(() => {
    const q = searchQuery.trim();
    const qPy = stripPinyinTones(q).replace(/\s+/g, '');
    const qVi = stripVietnameseTones(q);

    return allVocab.filter((w) => {
      if (selectedHskGroup !== 'all' && getHskGroupKey(w.hsk) !== selectedHskGroup) return false;
      if (selectedLesson !== 0 && w.lesson !== selectedLesson) return false;
      if (masteryFilter === 'mastered' && !masteredSet.has(w.id)) return false;
      if (masteryFilter === 'unmastered' && masteredSet.has(w.id)) return false;

      if (q) {
        const hitHanzi = w.hanzi.includes(q);
        const hitPinyin = w.pinyinPlain.replace(/\s+/g, '').includes(qPy) || w.pinyin.toLowerCase().includes(q.toLowerCase());
        const hitHv = stripVietnameseTones(w.hanViet).includes(qVi);
        const hitVi = stripVietnameseTones(w.meaning).includes(qVi) || stripVietnameseTones(w.topic).includes(qVi);
        if (!hitHanzi && !hitPinyin && !hitHv && !hitVi) return false;
      }
      return true;
    });
  }, [allVocab, selectedHskGroup, selectedLesson, masteryFilter, searchQuery, masteredSet]);

  const handleSaveManualVocab = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mHanzi.trim() || !mPinyin.trim() || !mMeaning.trim()) return;
    const newWord: VocabWord = {
      id: `custom-${Date.now()}`,
      hanzi: mHanzi.trim(),
      pinyin: mPinyin.trim(),
      pinyinPlain: stripPinyinTones(mPinyin),
      hanViet: mHanViet.trim() || '—',
      pos: mPos,
      book: Math.min(6, mHsk) as BookNumber,
      lesson: 1,
      hsk: mHsk,
      topic: `Tự thêm (${formatHskLabel(mHsk)})`,
      meaning: mMeaning.trim(),
      example: {
        hanzi: mExZh.trim() || `${mHanzi.trim()}。`,
        pinyin: mExPy.trim() || mPinyin.trim(),
        meaning: mExVi.trim() || mMeaning.trim(),
      },
      isCustom: true,
    };
    addCustomVocab([newWord]);
    setMHanzi('');
    setMPinyin('');
    setMHanViet('');
    setMMeaning('');
    setMExZh('');
    setMExPy('');
    setMExVi('');
    setShowAddModal(false);
  };

  const handleGenerateAiVocab = async (e: React.FormEvent) => {
    e.preventDefault();
    setAiError('');
    setAiStatus('Đang gọi Gemini AI biên soạn từ mới chuẩn HSK 3.0...');
    setAiLoading(true);
    try {
      const { words, usedModel } = await generateVocabWithAI({
        apiKey: effectiveGeminiKey,
        model: settings.geminiModel,
        topic: aiTopic,
        book: Math.min(6, aiHsk) as BookNumber,
        hsk: aiHsk,
        count: aiCount,
        existingHanzi: allVocab.filter((w) => w.hsk === aiHsk).map((w) => w.hanzi),
        onStatus: setAiStatus,
      });
      if (!words.length) {
        setAiError('AI không trả về từ mới hợp lệ. Vui lòng thử lại.');
      } else {
        addCustomVocab(words);
        setAiStatus(`Đã thêm thành công ${words.length} từ mới (${formatHskLabel(aiHsk)}) bằng ${usedModel}!`);
        setTimeout(() => {
          setShowAiModal(false);
          setAiStatus('');
        }, 1200);
      }
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'Lỗi kết nối Gemini AI.');
    } finally {
      setAiLoading(false);
    }
  };

  const switchMainTab = (tab: 'curriculum' | 'daily' | 'review') => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  const toggleReviewDay = (day: number) => {
    setSelectedReviewDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day].sort((a, b) => a - b)
    );
  };

  const activeGroupLabel =
    selectedHskGroup === 'all'
      ? 'Tất cả HSK 1–9'
      : HSK30_GROUPS.find((g) => g.key === selectedHskGroup)?.label || `HSK ${selectedHskGroup}`;

  if (vocabLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3 text-slate-500">
        <Loader2 className="w-8 h-8 animate-spin text-brand-600" />
        <p className="text-sm font-medium">Đang nạp kho từ vựng chuẩn HSK 3.0 (1 → 9) offline...</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Header & 3 Main Mode Tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Kho Từ Vựng Chuẩn HSK 3.0 (1 → 9)</h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Tổng cộng <b>{allVocab.length.toLocaleString('vi-VN')}</b> từ (đầy đủ 100% HSK 1–4 + nền tảng HSK 5–9) • Đã thuộc{' '}
            <b className="text-emerald-600 dark:text-emerald-400">{masteredSet.size.toLocaleString('vi-VN')}</b> từ
          </p>
        </div>

        <div className="inline-flex p-1 rounded-2xl bg-slate-200/70 dark:bg-slate-800/80 self-start overflow-x-auto max-w-full">
          {[
            { id: 'curriculum', label: 'Theo cấp HSK 1–9', icon: BookOpen },
            { id: 'daily', label: 'Học 30 từ/ngày', icon: Calendar },
            { id: 'review', label: 'Dò lại ngày đã học', icon: RotateCcw },
          ].map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => switchMainTab(t.id as typeof activeTab)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
                  active
                    ? 'bg-white dark:bg-slate-900 text-brand-700 dark:text-brand-300 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ==================== TAB 1: THEO CẤP HSK 3.0 (1 -> 9) ==================== */}
      {activeTab === 'curriculum' && (
        <div className="space-y-4">
          {/* HSK 3.0 Pills & Action Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => {
                  setSelectedHskGroup('all');
                  setSelectedLesson(0);
                }}
                className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                  selectedHskGroup === 'all'
                    ? 'bg-brand-600 text-white border-brand-600'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                }`}
              >
                Tất cả ({allVocab.length})
              </button>
              {HSK30_GROUPS.map((g) => (
                <button
                  key={g.key}
                  type="button"
                  onClick={() => {
                    setSelectedHskGroup(g.key);
                    setSelectedLesson(0);
                  }}
                  className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                    selectedHskGroup === g.key
                      ? 'bg-brand-600 text-white border-brand-600'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-brand-300'
                  }`}
                >
                  {g.label} ({countByGroup[g.key] || 0})
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowAddModal(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <Plus className="w-3.5 h-3.5 text-brand-600" />
                <span>Thêm từ thủ công</span>
              </button>
              <button
                type="button"
                onClick={() => setShowAiModal(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Mở rộng bằng AI</span>
              </button>
            </div>
          </div>

          {/* Search & Filters */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3 shadow-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5">
              <div className="lg:col-span-6 relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm Chữ Hán, Pinyin (có/không dấu), Hán Việt, nghĩa..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              <select
                value={selectedLesson}
                onChange={(e) => setSelectedLesson(Number(e.target.value))}
                className="lg:col-span-3 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium"
              >
                <option value={0}>Tất cả các bài / chủ đề</option>
                {availableLessonsInGroup.map((l) => (
                  <option key={l} value={l}>
                    Bài {l}
                  </option>
                ))}
              </select>

              <select
                value={masteryFilter}
                onChange={(e) => setMasteryFilter(e.target.value as typeof masteryFilter)}
                className="lg:col-span-3 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium"
              >
                <option value="all">Tất cả trạng thái</option>
                <option value="unmastered">Chưa thuộc</option>
                <option value="mastered">Đã thuộc</option>
              </select>
            </div>

            {/* Sub-view Mode & Pinyin Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-1.5">
                {[
                  { id: 'list', label: `Danh sách (${filteredCurriculumWords.length})`, icon: List },
                  { id: 'flashcard', label: 'Flashcard lật thẻ', icon: Layers },
                  { id: 'quiz', label: 'Kiểm tra Quiz', icon: Trophy },
                ].map((m) => {
                  const Icon = m.icon;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setCurriculumView(m.id as typeof curriculumView)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                        curriculumView === m.id
                          ? 'bg-brand-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{m.label}</span>
                    </button>
                  );
                })}
              </div>

              {curriculumView === 'list' && (
                <button
                  type="button"
                  onClick={() => setHidePinyin((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                    hidePinyin
                      ? 'bg-amber-50 border-amber-300 text-amber-800 dark:bg-amber-950/60 dark:border-amber-700 dark:text-amber-300'
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {hidePinyin ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{hidePinyin ? 'Đang ẩn Pinyin' : 'Ẩn/Hiện Pinyin'}</span>
                </button>
              )}
            </div>
          </div>

          {curriculumView === 'list' && (
            <VocabCardList words={filteredCurriculumWords} hidePinyin={hidePinyin} />
          )}
          {curriculumView === 'flashcard' && (
            <FlashcardDeck words={filteredCurriculumWords} title={activeGroupLabel} />
          )}
          {curriculumView === 'quiz' && (
            <VocabQuiz
              pool={filteredCurriculumWords}
              distractorPool={allVocab}
              title={`Kiểm tra từ vựng ${activeGroupLabel} (HSK 3.0)`}
            />
          )}
        </div>
      )}

      {/* ==================== TAB 2: HỌC MỖI NGÀY (30 TỪ / NGÀY — HSK 1 → 9) ==================== */}
      {activeTab === 'daily' && activeDayChunk && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    Ngày {activeDayChunk.day} / {totalDays}
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300">
                    {activeDayChunk.hskRange}
                  </span>
                  {completedDailyDaySet.has(activeDayChunk.day) && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Đã hoàn thành
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Lộ trình tuần tự HSK 1 → HSK 9 • Hôm nay gồm <b>{activeDayChunk.words.length} từ</b> (Đã thuộc{' '}
                  <b>{activeDayChunk.words.filter((w) => masteredSet.has(w.id)).length}</b>/{activeDayChunk.words.length})
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCurrentDay(nextUnfinishedDay)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300 border border-sky-200 dark:border-sky-800 text-xs font-semibold hover:bg-sky-100 transition"
                >
                  <FastForward className="w-3.5 h-3.5" />
                  <span>Ngày chưa học (Ngày {nextUnfinishedDay})</span>
                </button>

                {completedDailyDaySet.has(activeDayChunk.day) ? (
                  <button
                    type="button"
                    onClick={() => toggleDailyDayCompleted(activeDayChunk.day)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Đã hoàn thành Ngày {activeDayChunk.day}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      completeDailyDay(
                        activeDayChunk.day,
                        activeDayChunk.words.map((w) => w.id)
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Hoàn thành Ngày {activeDayChunk.day} (Thuộc cả {activeDayChunk.words.length} từ)</span>
                  </button>
                )}
              </div>
            </div>

            {/* Quick Jump to Start of Each HSK 3.0 Level */}
            <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              <span className="text-[11px] font-semibold text-slate-400 mr-1">Nhảy nhanh tới cấp:</span>
              {hskStartDays.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setCurrentDay(item.startDay)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${
                    getHskGroupKey(activeDayChunk.firstHsk) === item.key
                      ? 'bg-brand-600 text-white border-brand-600'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-brand-400'
                  }`}
                >
                  {item.label} (N.{item.startDay})
                </button>
              ))}
            </div>

            {/* Day Navigator Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentDay <= 1}
                  onClick={() => setCurrentDay((d) => Math.max(1, d - 1))}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <ChevronLeft className="w-4 h-4" /> Ngày trước
                </button>

                <select
                  value={currentDay}
                  onChange={(e) => setCurrentDay(Number(e.target.value))}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold"
                >
                  {dailyChunks.map((c) => (
                    <option key={c.day} value={c.day}>
                      Ngày {c.day} — {c.hskRange}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  disabled={currentDay >= totalDays}
                  onClick={() => setCurrentDay((d) => Math.min(totalDays, d + 1))}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  Ngày sau <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowDayGrid((v) => !v)}
                className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline"
              >
                {showDayGrid ? 'Thu gọn bảng tổng quan các ngày ▲' : `Mở bảng tổng quan ${totalDays} ngày ▼`}
              </button>
            </div>

            {showDayGrid && (
              <div className="space-y-2 pt-2">
                <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-emerald-500 inline-block" /> Đã hoàn thành ({completedDailyDaySet.size})
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-sky-500 inline-block" /> Đang học
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded bg-slate-200 dark:bg-slate-700 inline-block" /> Chưa học
                  </span>
                </div>

                <div className="grid grid-cols-7 sm:grid-cols-10 md:grid-cols-14 lg:grid-cols-17 gap-1.5 max-h-48 overflow-y-auto p-1">
                  {dailyChunks.map((c) => {
                    const masteredInDay = c.words.filter((w) => masteredSet.has(w.id)).length;
                    const done = completedDailyDaySet.has(c.day) || (c.words.length > 0 && masteredInDay === c.words.length);
                    const inProg = !done && masteredInDay > 0;
                    const isCurrent = c.day === currentDay;

                    let colorClass =
                      'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700';
                    if (done) {
                      colorClass = 'bg-emerald-500 text-white hover:bg-emerald-600';
                    } else if (inProg) {
                      colorClass = 'bg-sky-500 text-white hover:bg-sky-600';
                    }

                    return (
                      <button
                        key={c.day}
                        type="button"
                        onClick={() => setCurrentDay(c.day)}
                        title={`Ngày ${c.day}: ${c.hskRange} (${masteredInDay}/${c.words.length} từ đã thuộc)`}
                        className={`h-8 rounded-lg text-xs font-bold transition ${colorClass} ${
                          isCurrent ? 'ring-2 ring-offset-2 ring-brand-600 dark:ring-offset-slate-900 scale-105' : ''
                        }`}
                      >
                        {c.day}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {[
                { id: 'list', label: `Danh sách ${activeDayChunk.words.length} từ`, icon: List },
                { id: 'flashcard', label: `Flashcard (${activeDayChunk.words.length} từ)`, icon: Layers },
                { id: 'quiz', label: `Dò bài Ngày ${activeDayChunk.day}`, icon: Trophy },
              ].map((m) => {
                const Icon = m.icon;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setDailyView(m.id as typeof dailyView)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
                      dailyView === m.id
                        ? 'bg-brand-600 text-white shadow-sm'
                        : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>

            {dailyView === 'list' && (
              <button
                type="button"
                onClick={() => setHidePinyin((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
              >
                {hidePinyin ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{hidePinyin ? 'Đang ẩn Pinyin' : 'Ẩn Pinyin'}</span>
              </button>
            )}
          </div>

          {dailyView === 'list' && <VocabCardList words={activeDayChunk.words} hidePinyin={hidePinyin} pageSize={35} />}
          {dailyView === 'flashcard' && (
            <FlashcardDeck words={activeDayChunk.words} title={`Ngày ${activeDayChunk.day}`} />
          )}
          {dailyView === 'quiz' && (
            <VocabQuiz
              pool={activeDayChunk.words}
              distractorPool={baseVocab}
              title={`Dò bài Ngày ${activeDayChunk.day} (${activeDayChunk.hskRange})`}
            />
          )}
        </div>
      )}

      {/* ==================== TAB 3: DÒ LẠI TỪ VỰNG CÁC NGÀY ĐÃ HỌC ==================== */}
      {activeTab === 'review' && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-bold text-base">Chọn các ngày cần dò lại từ vựng</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Tự động liệt kê các ngày bạn đã học hoặc đang học dở. Chọn gộp nhiều ngày bất kỳ để ôn tổng hợp.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedReviewDays(learnedOrInProgressDays.map((d) => d.day))}
                  className="px-3 py-1.5 rounded-xl bg-brand-50 text-brand-700 dark:bg-brand-950/50 dark:text-brand-300 text-xs font-semibold hover:bg-brand-100"
                >
                  Tất cả ngày đã học ({learnedOrInProgressDays.length})
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedReviewDays(learnedOrInProgressDays.slice(-3).map((d) => d.day))}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-slate-700"
                >
                  3 ngày gần nhất
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedReviewDays(learnedOrInProgressDays.slice(-7).map((d) => d.day))}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-slate-700"
                >
                  7 ngày gần nhất
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedReviewDays([])}
                  className="px-3 py-1.5 rounded-xl text-xs font-medium text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Bỏ chọn
                </button>
              </div>
            </div>

            {learnedOrInProgressDays.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-5 text-center space-y-2.5">
                <p className="text-xs sm:text-sm text-slate-500">
                  Bạn chưa hoàn thành hoặc đánh dấu học từ nào trong lộ trình 30 từ/ngày.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => switchMainTab('daily')}
                    className="px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-semibold hover:bg-brand-700"
                  >
                    Bắt đầu học 30 từ/ngày ngay
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAllDaysPicker((v) => !v)}
                    className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold"
                  >
                    {showAllDaysPicker ? 'Ẩn danh sách mọi ngày' : 'Hoặc chọn ngày bất kỳ để dò thử'}
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
                {learnedOrInProgressDays.map((d) => {
                  const checked = selectedReviewDays.includes(d.day);
                  return (
                    <label
                      key={d.day}
                      className={`cursor-pointer rounded-xl border p-2.5 flex items-center justify-between gap-2 transition ${
                        checked
                          ? 'border-brand-500 bg-brand-50/70 dark:bg-brand-950/40 ring-1 ring-brand-500'
                          : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleReviewDay(d.day)}
                          className="rounded text-brand-600 focus:ring-brand-500"
                        />
                        <div>
                          <div className="text-xs font-bold">Ngày {d.day}</div>
                          <div className="text-[10px] text-slate-500">
                            {d.masteredCount}/{d.words.length} từ
                          </div>
                        </div>
                      </div>
                      <span
                        className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                          d.isDone ? 'bg-emerald-500' : 'bg-sky-500'
                        }`}
                      />
                    </label>
                  );
                })}
              </div>
            )}

            {(showAllDaysPicker || learnedOrInProgressDays.length > 0) && (
              <div className="pt-1">
                {learnedOrInProgressDays.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowAllDaysPicker((v) => !v)}
                    className="text-xs text-slate-500 hover:text-brand-600 font-medium mb-2"
                  >
                    {showAllDaysPicker ? 'Ẩn chọn thêm ngày khác ▲' : `+ Tích chọn thêm từ toàn bộ ${totalDays} ngày ▼`}
                  </button>
                )}
                {showAllDaysPicker && (
                  <div className="grid grid-cols-7 sm:grid-cols-12 md:grid-cols-16 gap-1.5 max-h-40 overflow-y-auto p-1">
                    {dailyChunks.map((c) => {
                      const active = selectedReviewDays.includes(c.day);
                      return (
                        <button
                          key={c.day}
                          type="button"
                          onClick={() => toggleReviewDay(c.day)}
                          title={`Ngày ${c.day}: ${c.hskRange}`}
                          className={`h-7 rounded-lg text-xs font-bold border transition ${
                            active
                              ? 'bg-brand-600 text-white border-brand-600'
                              : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {c.day}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
              <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyUnmasteredReview}
                  onChange={(e) => setOnlyUnmasteredReview(e.target.checked)}
                  className="rounded text-brand-600 focus:ring-brand-500"
                />
                <span>Chỉ dò các từ chưa thuộc</span>
              </label>

              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500">
                  Đang chọn: <b className="text-brand-600 dark:text-brand-400">{selectedReviewDays.length} ngày</b> ({reviewPool.length} từ)
                </span>
                <div className="inline-flex p-0.5 rounded-xl bg-slate-100 dark:bg-slate-800">
                  <button
                    type="button"
                    onClick={() => setReviewMode('quiz')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                      reviewMode === 'quiz' ? 'bg-brand-600 text-white' : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Trắc nghiệm dò từ
                  </button>
                  <button
                    type="button"
                    onClick={() => setReviewMode('flashcard')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                      reviewMode === 'flashcard' ? 'bg-brand-600 text-white' : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Flashcard dò nhanh
                  </button>
                </div>
              </div>
            </div>
          </div>

          {reviewPool.length > 0 ? (
            reviewMode === 'quiz' ? (
              <VocabQuiz
                pool={reviewPool}
                distractorPool={baseVocab}
                title={`Dò lại ${selectedReviewDays.length} ngày đã chọn (${reviewPool.length} từ)`}
              />
            ) : (
              <FlashcardDeck words={reviewPool} title={`Flashcard dò nhanh (${selectedReviewDays.length} ngày)`} />
            )
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center text-sm text-slate-500">
              Hãy tích chọn ít nhất 1 ngày (hoặc bỏ lọc "Chỉ dò từ chưa thuộc") để bắt đầu ôn tập.
            </div>
          )}
        </div>
      )}

      {/* ==================== MODAL: THÊM TỪ THỦ CÔNG (HSK 1 -> 9) ==================== */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
              <h3 className="font-bold text-base">Thêm từ vựng mới (HSK 1 → 9)</h3>
              <button type="button" onClick={() => setShowAddModal(false)} className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveManualVocab} className="p-5 space-y-3 text-xs sm:text-sm">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Chữ Hán *</label>
                  <input
                    required
                    value={mHanzi}
                    onChange={(e) => setMHanzi(e.target.value)}
                    placeholder="VD: 鼓励"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-zh"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Pinyin *</label>
                  <input
                    required
                    value={mPinyin}
                    onChange={(e) => setMPinyin(e.target.value)}
                    placeholder="VD: gǔlì"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className="block text-xs font-semibold mb-1">Âm Hán Việt</label>
                  <input
                    value={mHanViet}
                    onChange={(e) => setMHanViet(e.target.value)}
                    placeholder="Cổ lệ"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Từ loại</label>
                  <select
                    value={mPos}
                    onChange={(e) => setMPos(e.target.value)}
                    className="w-full px-2.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  >
                    {['Danh từ', 'Động từ', 'Tính từ', 'Phó từ', 'Giới từ', 'Liên từ', 'Lượng từ', 'Thành ngữ'].map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Cấp HSK 3.0</label>
                  <select
                    value={mHsk}
                    onChange={(e) => setMHsk(Number(e.target.value) as HskLevel)}
                    className="w-full px-2.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  >
                    {ALL_HSK_LEVELS.map((lvl) => (
                      <option key={lvl} value={lvl}>{formatHskLabel(lvl)}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Nghĩa tiếng Việt *</label>
                <input
                  required
                  value={mMeaning}
                  onChange={(e) => setMMeaning(e.target.value)}
                  placeholder="VD: Khích lệ, động viên"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>
              <div className="space-y-2 pt-1 border-t border-slate-100 dark:border-slate-800">
                <label className="block text-xs font-semibold text-slate-500">Câu ví dụ (tùy chọn)</label>
                <input
                  value={mExZh}
                  onChange={(e) => setMExZh(e.target.value)}
                  placeholder="Câu chữ Hán ví dụ..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-zh"
                />
                <input
                  value={mExPy}
                  onChange={(e) => setMExPy(e.target.value)}
                  placeholder="Pinyin câu ví dụ..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
                <input
                  value={mExVi}
                  onChange={(e) => setMExVi(e.target.value)}
                  placeholder="Dịch nghĩa tiếng Việt..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-500">
                  Hủy
                </button>
                <button type="submit" className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold">
                  Lưu từ mới
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== MODAL: MỞ RỘNG TỪ BẰNG GEMINI AI (HSK 1 -> 9) ==================== */}
      {showAiModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-indigo-600 to-violet-600 text-white">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                <h3 className="font-bold text-sm">Mở rộng từ vựng HSK 3.0 bằng Gemini AI</h3>
              </div>
              <button type="button" onClick={() => setShowAiModal(false)} className="p-1 rounded-lg hover:bg-white/15">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleGenerateAiVocab} className="p-5 space-y-3.5 text-sm">
              <div>
                <label className="block text-xs font-semibold mb-1">Chủ đề muốn mở rộng</label>
                <input
                  required
                  value={aiTopic}
                  onChange={(e) => setAiTopic(e.target.value)}
                  placeholder="VD: Logistics xuất nhập khẩu, Từ gần nghĩa HSK 4, Học thuật HSK 7–9..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Cấp độ HSK 3.0 (1 → 9)</label>
                  <select
                    value={aiHsk}
                    onChange={(e) => setAiHsk(Number(e.target.value) as HskLevel)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                  >
                    {ALL_HSK_LEVELS.map((lvl) => (
                      <option key={lvl} value={lvl}>{formatHskLabel(lvl)}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Số lượng từ tạo</label>
                  <select
                    value={aiCount}
                    onChange={(e) => setAiCount(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                  >
                    {[5, 10, 15, 20].map((c) => (
                      <option key={c} value={c}>{c} từ mới</option>
                    ))}
                  </select>
                </div>
              </div>

              {aiStatus && (
                <div className="rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 px-3 py-2 text-xs flex items-center gap-2">
                  {aiLoading && <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />}
                  <span>{aiStatus}</span>
                </div>
              )}
              {aiError && (
                <div className="rounded-xl bg-red-50 dark:bg-red-950/50 text-red-600 dark:text-red-300 px-3 py-2 text-xs">
                  {aiError}
                </div>
              )}

              <div className="flex justify-end gap-2 pt-1">
                <button type="button" onClick={() => setShowAiModal(false)} className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-500">
                  Đóng
                </button>
                <button
                  type="submit"
                  disabled={aiLoading}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold disabled:opacity-50"
                >
                  {aiLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                  <span>Tạo & thêm vào kho</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
