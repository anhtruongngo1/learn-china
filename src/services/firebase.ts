import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  type Auth,
  type User,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  type Firestore,
} from 'firebase/firestore';
import type { SyncableUserData } from '../types';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '',
};

export function isFirebaseConfigured(): boolean {
  return Boolean(firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.authDomain);
}

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;

function ensureFirebase(): { auth: Auth; db: Firestore } | null {
  if (!isFirebaseConfigured()) return null;
  if (!app) {
    app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
  }
  return auth && db ? { auth, db } : null;
}

export function subscribeAuth(callback: (user: User | null) => void): () => void {
  const fb = ensureFirebase();
  if (!fb) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(fb.auth, callback);
}

export async function loginWithGoogle(): Promise<User> {
  const fb = ensureFirebase();
  if (!fb) {
    throw new Error('Chưa cấu hình biến môi trường Firebase (.env). Vui lòng xem file .env.example.');
  }
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const result = await signInWithPopup(fb.auth, provider);
  return result.user;
}

export async function loginWithEmail(email: string, password: string): Promise<User> {
  const fb = ensureFirebase();
  if (!fb) {
    throw new Error('Chưa cấu hình biến môi trường Firebase (.env).');
  }
  const result = await signInWithEmailAndPassword(fb.auth, email, password);
  return result.user;
}

export async function registerWithEmail(email: string, password: string): Promise<User> {
  const fb = ensureFirebase();
  if (!fb) {
    throw new Error('Chưa cấu hình biến môi trường Firebase (.env).');
  }
  const result = await createUserWithEmailAndPassword(fb.auth, email, password);
  return result.user;
}

export async function logoutFirebase(): Promise<void> {
  const fb = ensureFirebase();
  if (!fb) return;
  await signOut(fb.auth);
}

export async function fetchUserCloudData(uid: string): Promise<SyncableUserData | null> {
  const fb = ensureFirebase();
  if (!fb) return null;
  const ref = doc(fb.db, 'users', uid, 'appState', 'hanyu30');
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  return snap.data() as SyncableUserData;
}

export async function saveUserCloudData(uid: string, data: SyncableUserData): Promise<void> {
  const fb = ensureFirebase();
  if (!fb) return;
  const ref = doc(fb.db, 'users', uid, 'appState', 'hanyu30');
  await setDoc(ref, { ...data, updatedAt: Date.now() }, { merge: true });
}
