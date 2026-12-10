import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Cloud,
  Download,
  Gauge,
  KeyRound,
  Loader2,
  LogIn,
  LogOut,
  RefreshCw,
  Smartphone,
  Sparkles,
  Trash2,
  Upload,
  Volume2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  DEFAULT_GEMINI_MODEL,
  PRESET_GEMINI_MODELS,
  callGeminiWithFallback,
  listAvailableModels,
} from '../services/gemini';
import { speakChinese } from '../services/tts';

export const SettingsPage: React.FC = () => {
  const {
    settings,
    updateSettings,
    setTtsRate,
    effectiveGeminiKey,
    hasEnvGeminiKey,
    firebaseConfigured,
    user,
    syncStatus,
    lastSyncedAt,
    setAuthModalOpen,
    signOutUser,
    syncNow,
    canInstallPwa,
    isPwaInstalled,
    triggerInstallPwa,
    exportBackupJson,
    importBackupJson,
    resetAllLocalData,
  } = useApp();

  const [apiKeyInput, setApiKeyInput] = useState(settings.geminiApiKey);
  const [modelsLoading, setModelsLoading] = useState(false);
  const [geminiMsg, setGeminiMsg] = useState('');
  const [geminiError, setGeminiError] = useState('');
  const [testingAi, setTestingAi] = useState(false);
  const [backupMsg, setBackupMsg] = useState('');

  const handleSaveGeminiKey = () => {
    updateSettings({ geminiApiKey: apiKeyInput.trim() });
    setGeminiError('');
    setGeminiMsg('Đã lưu cấu hình Gemini API Key thành công!');
  };

  const handleLoadModels = async () => {
    setGeminiError('');
    setGeminiMsg('');
    setModelsLoading(true);
    try {
      const keyToUse = apiKeyInput.trim() || effectiveGeminiKey;
      const list = await listAvailableModels(keyToUse);
      updateSettings({
        geminiApiKey: apiKeyInput.trim(),
        availableModels: list,
      });
      setGeminiMsg(`Đã tải thành công ${list.length} model khả dụng từ API Key của bạn.`);
    } catch (err) {
      setGeminiError(err instanceof Error ? err.message : 'Không thể tải danh sách model.');
    } finally {
      setModelsLoading(false);
    }
  };

  const handleTestGemini = async () => {
    setGeminiError('');
    setGeminiMsg('');
    setTestingAi(true);
    try {
      const { text, usedModel } = await callGeminiWithFallback({
        apiKey: apiKeyInput.trim() || effectiveGeminiKey,
        model: settings.geminiModel,
        parts: [{ text: 'Hãy trả lời đúng 1 câu ngắn chào người học Tiếng Trung bằng tiếng Việt.' }],
        onStatus: setGeminiMsg,
      });
      setGeminiMsg(`Kết nối thành công (${usedModel}): "${text}"`);
    } catch (err) {
      setGeminiError(err instanceof Error ? err.message : 'Kiểm tra kết nối thất bại.');
    } finally {
      setTestingAi(false);
    }
  };

  const handleExportJson = () => {
    const json = exportBackupJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hanyu30-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupMsg('Đã xuất file sao lưu JSON thành công!');
  };

  const handleImportJson = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      importBackupJson(text);
      setBackupMsg(`Đã khôi phục & gộp dữ liệu từ "${file.name}" thành công!`);
    } catch (err) {
      setBackupMsg(`Lỗi khôi phục: ${err instanceof Error ? err.message : 'File JSON không hợp lệ.'}`);
    } finally {
      e.target.value = '';
    }
  };

  const modelList = Array.from(
    new Set([DEFAULT_GEMINI_MODEL, ...PRESET_GEMINI_MODELS, ...(settings.availableModels || [])])
  );

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">Cài đặt hệ thống</h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Quản lý đồng bộ Firebase Cloud, cấu hình Gemini AI, ứng dụng PWA offline và sao lưu dữ liệu
        </p>
      </div>

      {/* ==================== 1. TÀI KHOẢN & ĐỒNG BỘ FIREBASE CLOUD (ĐẦU TIÊN) ==================== */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
              <Cloud className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-base">1. Tài khoản & Đồng bộ Firebase Cloud</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Đồng bộ đa thiết bị: kho bài tập, lịch sử làm bài, từ vựng tự thêm, tiến độ bài học, từ đã thuộc & các ngày học 30 từ
              </p>
            </div>
          </div>
        </div>

        {!firebaseConfigured && (
          <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 p-3.5 text-xs text-amber-900 dark:text-amber-200 flex gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <div>
              <b>Chế độ Offline cục bộ:</b> Chưa phát hiện biến môi trường Firebase (<code>VITE_FIREBASE_*</code>). Ứng dụng vẫn hoạt động mượt mà 100% và lưu toàn bộ dữ liệu trên máy bằng <code>localStorage</code>. Xem <code>.env.example</code> và <code>firebase/firestore.rules</code> để bật Cloud Firestore.
            </div>
          </div>
        )}

        {user ? (
          <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300 font-bold text-sm">
                <CheckCircle2 className="w-4 h-4" />
                <span>Đã đăng nhập & kích hoạt đồng bộ Cloud</span>
              </div>
              <div className="text-xs text-slate-700 dark:text-slate-200 font-medium">
                {user.displayName ? `${user.displayName} • ` : ''}
                {user.email}
              </div>
              <div className="text-[11px] text-slate-500">
                Trạng thái: <b>{syncStatus === 'syncing' ? 'Đang đồng bộ...' : syncStatus === 'synced' ? 'Đã đồng bộ' : syncStatus}</b>
                {lastSyncedAt && ` • Lần cuối: ${new Date(lastSyncedAt).toLocaleTimeString('vi-VN')}`}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={syncNow}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${syncStatus === 'syncing' ? 'animate-spin' : ''}`} />
                <span>Đồng bộ ngay</span>
              </button>
              <button
                type="button"
                onClick={signOutUser}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold hover:bg-slate-50"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Đăng xuất</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs text-slate-600 dark:text-slate-300">
              Đăng nhập bằng <b>Google</b> hoặc <b>Email/Mật khẩu</b> để lưu trữ tiến độ học an toàn trên Cloud Firestore.
            </div>
            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              className="shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs sm:text-sm font-bold shadow-sm transition"
            >
              <LogIn className="w-4 h-4" />
              <span>Đăng nhập lưu dữ liệu</span>
            </button>
          </div>
        )}
      </section>

      {/* ==================== 2. CẤU HÌNH GEMINI API KEY & MODEL (THỨ HAI) ==================== */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-bold text-base">2. Cấu hình Gemini API Key & Model</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Mặc định dùng <code>gemini-3.5-flash-lite</code>, tích hợp tự động retry & fallback khi gặp lỗi 503 / 429
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold">Gemini API Key</label>
              {hasEnvGeminiKey && (
                <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                  ✓ Đã có sẵn VITE_GEMINI_API_KEY trong .env
                </span>
              )}
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={apiKeyInput}
                  onChange={(e) => setApiKeyInput(e.target.value)}
                  placeholder={hasEnvGeminiKey ? 'Đang dùng khóa từ .env (nhập vào đây để ghi đè)' : 'AIzaSy...'}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                />
              </div>
              <button
                type="button"
                onClick={handleSaveGeminiKey}
                className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold shrink-0 transition"
              >
                Lưu Key
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
            <div className="sm:col-span-7">
              <label className="block text-xs font-semibold mb-1">Chọn Model Gemini mặc định</label>
              <select
                value={settings.geminiModel}
                onChange={(e) => updateSettings({ geminiModel: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-medium"
              >
                {modelList.map((m) => (
                  <option key={m} value={m}>
                    {m}
                    {m === DEFAULT_GEMINI_MODEL ? ' (Mặc định)' : ''}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-5 flex gap-2">
              <button
                type="button"
                disabled={modelsLoading}
                onClick={handleLoadModels}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-indigo-300 dark:border-indigo-700 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 text-xs font-bold hover:bg-indigo-100 transition disabled:opacity-50"
              >
                {modelsLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <RefreshCw className="w-3.5 h-3.5" />}
                <span>Tải DS model từ Key</span>
              </button>
              <button
                type="button"
                disabled={testingAi}
                onClick={handleTestGemini}
                className="px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-semibold hover:bg-slate-50 disabled:opacity-50"
              >
                {testingAi ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : 'Thử kết nối'}
              </button>
            </div>
          </div>

          {geminiMsg && (
            <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 px-3.5 py-2.5 text-xs text-emerald-800 dark:text-emerald-200">
              {geminiMsg}
            </div>
          )}
          {geminiError && (
            <div className="rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 px-3.5 py-2.5 text-xs text-red-700 dark:text-red-300">
              {geminiError}
            </div>
          )}
        </div>
      </section>

      {/* ==================== 3. CÀI ĐẶT PWA, PHÁT ÂM & SAO LƯU JSON (CUỐI CÙNG) ==================== */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand-100 dark:bg-brand-950/60 text-brand-700 dark:text-brand-300 flex items-center justify-center shrink-0">
            <Smartphone className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-bold text-base">3. Cài đặt PWA Offline, Phát âm & Sao lưu JSON</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Cài ứng dụng về màn hình chính, tùy chỉnh tốc độ giọng đọc zh-CN và sao lưu/khôi phục file JSON
            </p>
          </div>
        </div>

        {/* PWA Status & Install */}
        <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5 text-xs">
            <div className="font-bold text-slate-800 dark:text-slate-100">
              Ứng dụng PWA Học Offline 100% (Workbox Precache)
            </div>
            <p className="text-slate-500 dark:text-slate-400">
              Toàn bộ mã nguồn + 3.000 từ vựng Hán ngữ 3.0 được lưu sẵn trong bộ nhớ đệm trình duyệt để học ngay cả khi tắt mạng.
            </p>
          </div>
          {isPwaInstalled ? (
            <span className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 text-xs font-bold">
              <CheckCircle2 className="w-4 h-4" /> Đã cài như App
            </span>
          ) : (
            <button
              type="button"
              onClick={triggerInstallPwa}
              className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold transition"
            >
              <Download className="w-4 h-4" />
              <span>{canInstallPwa ? 'Cài ứng dụng PWA ngay' : 'Cài qua menu trình duyệt'}</span>
            </button>
          )}
        </div>

        {/* TTS Speed Control */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
            <Gauge className="w-4 h-4 text-brand-600" />
            <span>Tốc độ phát âm tiếng Trung mặc định (zh-CN)</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTtsRate(0.75)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition ${
                settings.ttsRate === 0.75
                  ? 'bg-brand-600 text-white border-brand-600'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700'
              }`}
            >
              Chậm 0.75x
            </button>
            <button
              type="button"
              onClick={() => setTtsRate(1.0)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition ${
                settings.ttsRate === 1.0
                  ? 'bg-brand-600 text-white border-brand-600'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700'
              }`}
            >
              Bình thường 1.0x
            </button>
            <button
              type="button"
              onClick={() => speakChinese('你好！欢迎学习汉语三点零！', settings.ttsRate)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold hover:bg-slate-200"
            >
              <Volume2 className="w-3.5 h-3.5 text-brand-600" /> Nghe thử
            </button>
          </div>
        </div>

        {/* Backup & Restore JSON */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-bold hover:opacity-90 transition"
            >
              <Download className="w-4 h-4" />
              <span>Xuất sao lưu JSON</span>
            </button>

            <label className="cursor-pointer inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition">
              <Upload className="w-4 h-4 text-brand-600" />
              <span>Khôi phục từ JSON</span>
              <input type="file" accept=".json,application/json" onChange={handleImportJson} className="hidden" />
            </label>

            <button
              type="button"
              onClick={() => {
                if (window.confirm('Bạn có chắc chắn muốn đặt lại toàn bộ tiến độ học tập lưu trên thiết bị này?')) {
                  resetAllLocalData();
                  setBackupMsg('Đã đặt lại toàn bộ dữ liệu học tập cục bộ.');
                }
              }}
              className="ml-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 text-xs font-semibold transition"
            >
              <Trash2 className="w-4 h-4" />
              <span>Xóa dữ liệu cục bộ</span>
            </button>
          </div>

          {backupMsg && (
            <div className="rounded-xl bg-slate-100 dark:bg-slate-800 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200">
              {backupMsg}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
