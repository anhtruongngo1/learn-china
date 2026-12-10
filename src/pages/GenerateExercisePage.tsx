import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  FileText,
  FileUp,
  Loader2,
  Play,
  Settings,
  Sparkles,
  UploadCloud,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { BookNumber, ExerciseQuestion, ExerciseSet, HskLevel, QuestionType } from '../types';
import { ALL_HSK_LEVELS, formatHskLabel } from '../data/hsk30';
import {
  extractExercisesFromMedia,
  extractExercisesFromTextChunk,
  generateExercisesWithAI,
} from '../services/gemini';
import { extractFileForAI, splitTextIntoChunks } from '../services/fileExtractor';

const ALL_TYPES: { id: QuestionType; label: string }[] = [
  { id: 'multiple_choice', label: 'Trắc nghiệm' },
  { id: 'fill_blank', label: 'Điền chữ Hán / Pinyin' },
  { id: 'error_correction', label: 'Tìm & sửa lỗi sai' },
  { id: 'sentence_reorder', label: 'Sắp xếp thành câu' },
];

export const GenerateExercisePage: React.FC = () => {
  const { effectiveGeminiKey, settings, saveCustomExercise } = useApp();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [mode, setMode] = useState<'topic' | 'import'>(
    searchParams.get('mode') === 'import' ? 'import' : 'topic'
  );

  useEffect(() => {
    if (searchParams.get('mode') === 'import') setMode('import');
  }, [searchParams]);

  // Topic AI generation state
  const [customTitle, setCustomTitle] = useState('');
  const [book, setBook] = useState<BookNumber>(4);
  const [hsk, setHsk] = useState<HskLevel>(4);
  const [topic, setTopic] = useState('Phân biệt từ gần nghĩa HSK 4 (适应/适合, 及时/按时) & 之所以…是因为…');
  const [count, setCount] = useState(20);
  const [selectedTypes, setSelectedTypes] = useState<QuestionType[]>([
    'multiple_choice',
    'fill_blank',
    'error_correction',
    'sentence_reorder',
  ]);

  // Import file state
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [importTitle, setImportTitle] = useState('');
  const [importHsk, setImportHsk] = useState<HskLevel>(4);

  // Progress & Results
  const [loading, setLoading] = useState(false);
  const [progressMsg, setProgressMsg] = useState('');
  const [progressPct, setProgressPct] = useState(0);
  const [extractedCount, setExtractedCount] = useState(0);
  const [error, setError] = useState('');
  const [createdSet, setCreatedSet] = useState<ExerciseSet | null>(null);

  const toggleType = (t: QuestionType) => {
    setSelectedTypes((prev) =>
      prev.includes(t) ? (prev.length > 1 ? prev.filter((x) => x !== t) : prev) : [...prev, t]
    );
  };

  const handleGenerateByTopic = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setCreatedSet(null);
    setLoading(true);
    setProgressPct(15);
    setProgressMsg(`Đang tạo ${count} câu bài tập bằng ${settings.geminiModel}...`);

    try {
      const { questions, usedModel } = await generateExercisesWithAI({
        apiKey: effectiveGeminiKey,
        model: settings.geminiModel,
        book,
        hsk,
        topic: topic.trim() || `Tổng hợp Hán ngữ ${book}`,
        count,
        types: selectedTypes,
        onStatus: setProgressMsg,
      });

      if (!questions.length) {
        throw new Error('AI không trả về câu hỏi hợp lệ. Vui lòng thử lại.');
      }

      const finalTitle =
        customTitle.trim() || `AI ${formatHskLabel(hsk)} (3.0) — ${topic.trim().slice(0, 48)}`;

      const newSet: ExerciseSet = {
        id: `ai-ex-${Date.now()}`,
        title: finalTitle,
        description: `Bộ bài tập ${questions.length} câu tạo tự động bằng ${usedModel}. Chủ đề: ${topic}.`,
        book,
        hsk,
        hskRangeLabel: formatHskLabel(hsk),
        topic: topic.trim(),
        questions,
        isBuiltIn: false,
        createdAt: Date.now(),
      };

      saveCustomExercise(newSet);
      setCreatedSet(newSet);
      setProgressPct(100);
      setProgressMsg(`Hoàn tất! Đã tạo ${questions.length} câu hỏi bằng model ${usedModel}.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Có lỗi xảy ra khi gọi Gemini AI.');
    } finally {
      setLoading(false);
    }
  };

  const handleImportFile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) {
      setError('Vui lòng chọn một file bài tập (.docx, .pdf, ảnh chụp hoặc .txt).');
      return;
    }

    setError('');
    setCreatedSet(null);
    setLoading(true);
    setExtractedCount(0);
    setProgressPct(5);
    setProgressMsg(`Đang đọc nội dung file "${selectedFile.name}"...`);

    try {
      const extracted = await extractFileForAI(selectedFile);
      const collected: ExerciseQuestion[] = [];
      let lastModel = settings.geminiModel;

      if (extracted.mode === 'text' && extracted.text) {
        const chunks = splitTextIntoChunks(extracted.text, 3200);
        if (!chunks.length) {
          throw new Error('File không có nội dung văn bản để trích xuất.');
        }

        setProgressMsg(
          `Đã đọc thành công (${extracted.text.length.toLocaleString('vi-VN')} ký tự) → chia thành ${chunks.length} đoạn trích xuất không giới hạn...`
        );

        for (let i = 0; i < chunks.length; i++) {
          setProgressPct(Math.round(10 + ((i + 0.3) / chunks.length) * 85));
          setProgressMsg(
            `Đang trích xuất đoạn ${i + 1}/${chunks.length} • Đã thu được ${collected.length} câu hỏi...`
          );

          const { questions, usedModel } = await extractExercisesFromTextChunk({
            apiKey: effectiveGeminiKey,
            model: settings.geminiModel,
            chunkText: chunks[i],
            chunkIndex: i,
            totalChunks: chunks.length,
            onStatus: (s) => setProgressMsg(`Đoạn ${i + 1}/${chunks.length}: ${s}`),
          });
          lastModel = usedModel;
          collected.push(...questions);
          setExtractedCount(collected.length);
          setProgressPct(Math.round(10 + ((i + 1) / chunks.length) * 85));
        }
      } else if (extracted.mode === 'media' && extracted.base64 && extracted.mimeType) {
        setProgressPct(35);
        setProgressMsg(`Đang gửi tài liệu hình ảnh/PDF sang Gemini Vision (${settings.geminiModel}) để OCR và tách câu...`);

        const { questions, usedModel } = await extractExercisesFromMedia({
          apiKey: effectiveGeminiKey,
          model: settings.geminiModel,
          base64Data: extracted.base64,
          mimeType: extracted.mimeType,
          fileName: selectedFile.name,
          onStatus: setProgressMsg,
        });
        lastModel = usedModel;
        collected.push(...questions);
        setExtractedCount(collected.length);
      }

      if (!collected.length) {
        throw new Error('Không tìm thấy câu hỏi bài tập nào trong file tải lên.');
      }

      const defaultName = selectedFile.name.replace(/\.[^.]+$/, '');
      const newSet: ExerciseSet = {
        id: `import-ex-${Date.now()}`,
        title: importTitle.trim() || `Đề Import — ${defaultName}`,
        description: `Trích xuất ${collected.length} câu từ file "${selectedFile.name}" bằng ${lastModel}.`,
        book: Math.min(6, importHsk) as BookNumber,
        hsk: importHsk,
        hskRangeLabel: formatHskLabel(importHsk),
        topic: `Import: ${defaultName}`,
        questions: collected,
        isBuiltIn: false,
        createdAt: Date.now(),
      };

      saveCustomExercise(newSet);
      setCreatedSet(newSet);
      setProgressPct(100);
      setProgressMsg(`Trích xuất hoàn tất ${collected.length} câu hỏi từ "${selectedFile.name}"!`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Lỗi trích xuất file.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Tạo bài tập AI & Import File</h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Sử dụng Gemini AI ({settings.geminiModel}) có tự động retry & fallback khi quá tải
          </p>
        </div>

        <div className="inline-flex p-1 rounded-2xl bg-slate-200/70 dark:bg-slate-800/80 self-start">
          <button
            type="button"
            onClick={() => setMode('topic')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
              mode === 'topic'
                ? 'bg-white dark:bg-slate-900 text-indigo-700 dark:text-indigo-300 shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Tạo theo chủ đề</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('import')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
              mode === 'import'
                ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-300 shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <FileUp className="w-4 h-4" />
            <span>Import File (.docx/.pdf/Ảnh)</span>
          </button>
        </div>
      </div>

      {!effectiveGeminiKey && (
        <div className="rounded-2xl border border-amber-300 bg-amber-50 dark:bg-amber-950/40 dark:border-amber-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-amber-900 dark:text-amber-200">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Chưa có Gemini API Key</p>
              <p>Vui lòng nhập API Key trong mục Cài đặt để bật tính năng tạo bài tập AI và Import file thông minh.</p>
            </div>
          </div>
          <Link
            to="/settings"
            className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-600 text-white font-semibold hover:bg-amber-700"
          >
            <Settings className="w-3.5 h-3.5" /> Mở Cài đặt
          </Link>
        </div>
      )}

      {/* ==================== MODE 1: GENERATE BY TOPIC ==================== */}
      {mode === 'topic' && (
        <form
          onSubmit={handleGenerateByTopic}
          className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4 shadow-sm"
        >
          <div>
            <label className="block text-xs font-semibold mb-1">Tên bộ bài tập (tùy chọn)</label>
            <input
              value={customTitle}
              onChange={(e) => setCustomTitle(e.target.value)}
              placeholder="Để trống AI sẽ tự đặt tên theo Quyển & Chủ đề"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Quyển Hán ngữ 3.0</label>
              <select
                value={book}
                onChange={(e) => {
                  const val = Number(e.target.value) as BookNumber;
                  setBook(val);
                  setHsk(val as HskLevel);
                }}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              >
                {[1, 2, 3, 4, 5, 6].map((b) => (
                  <option key={b} value={b}>Hán ngữ {b}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Cấp độ HSK 3.0 (1 → 9)</label>
              <select
                value={hsk}
                onChange={(e) => {
                  const val = Number(e.target.value) as HskLevel;
                  setHsk(val);
                  setBook(Math.min(6, val) as BookNumber);
                }}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              >
                {ALL_HSK_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {formatHskLabel(lvl)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Số lượng câu</label>
              <select
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              >
                {[10, 15, 20, 30, 40].map((c) => (
                  <option key={c} value={c}>{c} câu hỏi</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">Chủ đề / Ngữ pháp trọng tâm *</label>
            <textarea
              required
              rows={2}
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="VD: Phân biệt 就 và 才, bổ ngữ xu hướng kép, giao tiếp đàm phán thương mại..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-2">Dạng câu hỏi cần tạo</label>
            <div className="flex flex-wrap gap-2">
              {ALL_TYPES.map((t) => {
                const active = selectedTypes.includes(t.id);
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => toggleType(t.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                      active
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {active ? '✓ ' : ''}{t.label}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-sm disabled:opacity-50 transition"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            <span>{loading ? 'Đang tạo bộ bài tập...' : `Tạo ${count} câu bài tập bằng Gemini AI`}</span>
          </button>
        </form>
      )}

      {/* ==================== MODE 2: IMPORT FILE (.docx / .pdf / Ảnh / .txt) ==================== */}
      {mode === 'import' && (
        <form
          onSubmit={handleImportFile}
          className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4 shadow-sm"
        >
          <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 p-3.5 text-xs text-emerald-900 dark:text-emerald-200 space-y-1">
            <p className="font-bold">Trích xuất không giới hạn số câu hỏi từ mọi tài liệu:</p>
            <p>
              • Hỗ trợ <b>Word (.docx)</b> bằng <code>mammoth</code>, <b>PDF (.pdf)</b>, <b>Văn bản (.txt)</b> và <b>Ảnh chụp bài tập (.jpg/.png/.webp)</b>.<br />
              • Tự động chia nhỏ tài liệu lớn thành nhiều đoạn và hiển thị tiến trình trực tiếp; nếu đề trên 50 câu, trang làm bài tự phân trang 25 câu/trang mượt mà.
            </p>
          </div>

          <label className="block cursor-pointer rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-emerald-500 p-6 text-center transition bg-slate-50/70 dark:bg-slate-800/40">
            <input
              type="file"
              accept=".docx,.pdf,.txt,.md,image/*"
              onChange={(e) => {
                const file = e.target.files?.[0] || null;
                setSelectedFile(file);
                if (file && !importTitle) {
                  setImportTitle(file.name.replace(/\.[^.]+$/, ''));
                }
              }}
              className="hidden"
            />
            <UploadCloud className="w-10 h-10 mx-auto text-emerald-600 dark:text-emerald-400 mb-2" />
            {selectedFile ? (
              <div className="space-y-1">
                <div className="font-bold text-sm text-slate-900 dark:text-white inline-flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-emerald-600" />
                  <span>{selectedFile.name}</span>
                </div>
                <div className="text-xs text-slate-500">
                  {(selectedFile.size / 1024).toFixed(1)} KB • Bấm để đổi file khác
                </div>
              </div>
            ) : (
              <div className="space-y-1">
                <div className="font-bold text-sm text-slate-700 dark:text-slate-200">
                  Bấm để chọn file bài tập (.docx, .pdf, ảnh chụp, .txt)
                </div>
                <div className="text-xs text-slate-400">Hỗ trợ đề hàng trăm câu, tự động tách & giải thích tiếng Việt</div>
              </div>
            )}
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold mb-1">Tên bộ đề sau khi Import</label>
              <input
                value={importTitle}
                onChange={(e) => setImportTitle(e.target.value)}
                placeholder="Tự lấy theo tên file nếu để trống"
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Gắn cấp HSK 3.0</label>
              <select
                value={importHsk}
                onChange={(e) => setImportHsk(Number(e.target.value) as HskLevel)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              >
                {ALL_HSK_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>{formatHskLabel(lvl)}</option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || !selectedFile}
            className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm disabled:opacity-50 transition"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileUp className="w-4 h-4" />}
            <span>{loading ? 'Đang trích xuất câu hỏi...' : 'Bắt đầu trích xuất & tạo bộ đề'}</span>
          </button>
        </form>
      )}

      {/* Progress / Error / Success Feedback */}
      {(loading || progressMsg) && !error && (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-2.5 shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="inline-flex items-center gap-2 text-slate-700 dark:text-slate-200">
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin text-brand-600" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              )}
              <span>{progressMsg}</span>
            </span>
            <span className="text-brand-600 dark:text-brand-400">
              {extractedCount > 0 ? `${extractedCount} câu • ` : ''}
              {progressPct}%
            </span>
          </div>
          <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-brand-600 to-emerald-500 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      )}

      {error && (
        <div className="rounded-2xl bg-red-50 dark:bg-red-950/50 border border-red-300 dark:border-red-800 p-4 text-xs sm:text-sm text-red-700 dark:text-red-300">
          <b>Lỗi:</b> {error}
        </div>
      )}

      {createdSet && (
        <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300 font-bold text-sm">
              <CheckCircle2 className="w-5 h-5" />
              <span>Đã lưu thành công vào Kho bài tập!</span>
            </div>
            <div className="font-bold text-base text-slate-900 dark:text-white">{createdSet.title}</div>
            <div className="text-xs text-slate-600 dark:text-slate-300">
              Tổng cộng <b>{createdSet.questions.length}</b> câu hỏi — sẵn sàng luyện tập ngay.
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate(`/practice/${createdSet.id}`)}
            className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow transition"
          >
            <Play className="w-4 h-4" />
            <span>Làm bài ngay</span>
          </button>
        </div>
      )}
    </div>
  );
};
