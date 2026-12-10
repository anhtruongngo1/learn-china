import React, { useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Loader2,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { BUILTIN_EXERCISES } from '../data/exercises';
import { useApp } from '../context/AppContext';
import type { ExerciseQuestion } from '../types';
import { checkAnswerMatch } from '../utils/text';
import { TtsButton } from '../components/TtsButton';
import { explainQuestionWithAI } from '../services/gemini';
import { formatHskLabel } from '../data/hsk30';

const PAGE_SIZE = 25;

const TYPE_BADGES: Record<ExerciseQuestion['type'], { label: string; color: string }> = {
  multiple_choice: { label: 'Trắc nghiệm', color: 'bg-sky-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300' },
  fill_blank: { label: 'Điền chữ Hán / Pinyin', color: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300' },
  error_correction: { label: 'Tìm & sửa lỗi sai', color: 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300' },
  sentence_reorder: { label: 'Sắp xếp câu', color: 'bg-violet-100 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300' },
};

export const PracticePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { userData, addPracticeRecord, effectiveGeminiKey, settings } = useApp();

  const exerciseSet = useMemo(() => {
    return (
      userData.customExercises.find((e) => e.id === id) ||
      BUILTIN_EXERCISES.find((e) => e.id === id) ||
      null
    );
  }, [userData.customExercises, id]);

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [reorderIndices, setReorderIndices] = useState<Record<string, number[]>>({});
  const [submitted, setSubmitted] = useState(false);

  // Auto-pagination when > 50 questions (25/page + View All button)
  const shouldPaginateByDefault = (exerciseSet?.questions.length ?? 0) > 50;
  const [showAll, setShowAll] = useState(!shouldPaginateByDefault);
  const [page, setPage] = useState(1);

  // AI Explanation state per question
  const [aiExplanations, setAiExplanations] = useState<Record<string, string>>({});
  const [aiLoadingId, setAiLoadingId] = useState<string | null>(null);
  const [aiErrorMap, setAiErrorMap] = useState<Record<string, string>>({});
  const startTimeRef = useRef<number>(Date.now());

  if (!exerciseSet) {
    return (
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center space-y-3">
        <p className="text-slate-500">Không tìm thấy bộ bài tập này.</p>
        <Link to="/exercises" className="inline-flex items-center gap-1.5 text-brand-600 font-semibold text-sm">
          <ArrowLeft className="w-4 h-4" /> Quay lại Kho bài tập
        </Link>
      </div>
    );
  }

  const totalQuestions = exerciseSet.questions.length;
  const totalPages = Math.max(1, Math.ceil(totalQuestions / PAGE_SIZE));
  const usePagination = totalQuestions > 50 && !showAll;

  const visibleQuestions = usePagination
    ? exerciseSet.questions.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
    : exerciseSet.questions;

  const startOffset = usePagination ? (page - 1) * PAGE_SIZE : 0;

  const answeredCount = exerciseSet.questions.filter((q) => (answers[q.id] || '').trim().length > 0).length;

  const results = useMemo(() => {
    if (!submitted) return null;
    let score = 0;
    const map: Record<string, boolean> = {};
    exerciseSet.questions.forEach((q) => {
      const ok = checkAnswerMatch(answers[q.id] || '', q.correctAnswer, q.acceptedAnswers);
      map[q.id] = ok;
      if (ok) score += 1;
    });
    const pct = totalQuestions ? Math.round((score / totalQuestions) * 100) : 0;
    return { score, pct, map };
  }, [submitted, exerciseSet.questions, answers, totalQuestions]);

  const handleToggleReorderWord = (q: ExerciseQuestion, wordIdx: number) => {
    if (submitted) return;
    const current = reorderIndices[q.id] || [];
    const next = current.includes(wordIdx)
      ? current.filter((i) => i !== wordIdx)
      : [...current, wordIdx];
    setReorderIndices((prev) => ({ ...prev, [q.id]: next }));
    const words = q.words || [];
    const built = next.map((i) => words[i] || '').join('');
    setAnswers((prev) => ({ ...prev, [q.id]: built }));
  };

  const handleClearReorder = (qId: string) => {
    if (submitted) return;
    setReorderIndices((prev) => ({ ...prev, [qId]: [] }));
    setAnswers((prev) => ({ ...prev, [qId]: '' }));
  };

  const handleSubmit = () => {
    let score = 0;
    exerciseSet.questions.forEach((q) => {
      if (checkAnswerMatch(answers[q.id] || '', q.correctAnswer, q.acceptedAnswers)) {
        score += 1;
      }
    });
    const pct = totalQuestions ? Math.round((score / totalQuestions) * 100) : 0;
    const durationSeconds = Math.max(1, Math.round((Date.now() - startTimeRef.current) / 1000));

    addPracticeRecord({
      id: `rec-${Date.now()}`,
      exerciseId: exerciseSet.id,
      exerciseTitle: exerciseSet.title,
      score,
      total: totalQuestions,
      percentage: pct,
      completedAt: Date.now(),
      durationSeconds,
    });

    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setAnswers({});
    setReorderIndices({});
    setSubmitted(false);
    setPage(1);
    startTimeRef.current = Date.now();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAskAiExplain = async (q: ExerciseQuestion) => {
    setAiLoadingId(q.id);
    setAiErrorMap((prev) => ({ ...prev, [q.id]: '' }));
    try {
      const { explanation, usedModel } = await explainQuestionWithAI({
        apiKey: effectiveGeminiKey,
        model: settings.geminiModel,
        question: q,
        userAnswer: answers[q.id],
      });
      setAiExplanations((prev) => ({
        ...prev,
        [q.id]: `${explanation}\n\n— Giải thích bởi ${usedModel}`,
      }));
    } catch (err) {
      setAiErrorMap((prev) => ({
        ...prev,
        [q.id]: err instanceof Error ? err.message : 'Không thể gọi Gemini AI.',
      }));
    } finally {
      setAiLoadingId(null);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/exercises"
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kho bài tập</span>
        </Link>

        <div className="text-xs font-semibold text-slate-500">
          Đã trả lời: <b className="text-brand-600 dark:text-brand-400">{answeredCount}</b> / {totalQuestions} câu
        </div>
      </div>

      {/* Header Card */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-2">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          {exerciseSet.hsk && (
            <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 font-bold">
              {exerciseSet.hskRangeLabel || formatHskLabel(exerciseSet.hsk)}
            </span>
          )}
          {exerciseSet.book && (
            <span className="px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300">
              Quyển {exerciseSet.book}
            </span>
          )}
          <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
            {totalQuestions} câu hỏi
          </span>
        </div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">{exerciseSet.title}</h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">{exerciseSet.description}</p>
      </div>

      {/* Score Banner after Submit */}
      {submitted && results && (
        <div className="rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-5 sm:p-6 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
              <Trophy className="w-7 h-7 text-amber-300" />
            </div>
            <div>
              <div className="text-xs font-semibold text-emerald-100">Kết quả chấm điểm tự động</div>
              <div className="text-2xl font-extrabold">
                {results.score} / {totalQuestions} câu đúng ({results.pct}%)
              </div>
              <p className="text-xs text-emerald-100 mt-0.5">
                Xem chi tiết giải thích từng câu bên dưới hoặc bấm “Nhờ Gemini AI giải thích chi tiết hơn”.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white text-emerald-700 font-bold text-sm hover:bg-emerald-50 transition"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Làm lại bài này</span>
          </button>
        </div>
      )}

      {/* Pagination Bar (if > 50 questions) */}
      {totalQuestions > 50 && (
        <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="font-semibold text-slate-600 dark:text-slate-300">
            {showAll
              ? `Đang hiển thị toàn bộ ${totalQuestions} câu`
              : `Trang ${page} / ${totalPages} (Hiển thị câu ${startOffset + 1}–${Math.min(startOffset + PAGE_SIZE, totalQuestions)} / ${totalQuestions})`}
          </div>
          <div className="flex items-center gap-2">
            {!showAll && (
              <>
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => {
                    setPage((p) => Math.max(1, p - 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 font-semibold disabled:opacity-40"
                >
                  <ChevronLeft className="w-3.5 h-3.5" /> Trước
                </button>
                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => {
                    setPage((p) => Math.min(totalPages, p + 1));
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 font-semibold disabled:opacity-40"
                >
                  Sau <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="px-3 py-1.5 rounded-lg bg-brand-50 text-brand-700 dark:bg-brand-950/50 dark:text-brand-300 font-bold"
            >
              {showAll ? 'Phân trang 25 câu/trang' : 'Xem tất cả'}
            </button>
          </div>
        </div>
      )}

      {/* Question Cards */}
      <div className="space-y-4">
        {visibleQuestions.map((q, localIdx) => {
          const globalNum = startOffset + localIdx + 1;
          const badge = TYPE_BADGES[q.type];
          const userVal = answers[q.id] || '';
          const isCorrect = submitted && results?.map[q.id];
          const isWrong = submitted && results && !results.map[q.id];

          return (
            <div
              key={q.id}
              className={`rounded-2xl border p-5 space-y-3.5 shadow-sm transition ${
                isCorrect
                  ? 'bg-emerald-50/40 dark:bg-emerald-950/15 border-emerald-300 dark:border-emerald-800'
                  : isWrong
                    ? 'bg-red-50/40 dark:bg-red-950/15 border-red-300 dark:border-red-800'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
              }`}
            >
              {/* Question Header */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold text-xs flex items-center justify-center">
                    {globalNum}
                  </span>
                  <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${badge.color}`}>
                    {badge.label}
                  </span>
                  {isCorrect && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="w-4 h-4" /> Đúng
                    </span>
                  )}
                  {isWrong && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-red-600 dark:text-red-400">
                      <XCircle className="w-4 h-4" /> Sai
                    </span>
                  )}
                </div>

                {(q.ttsText || q.promptZh) && (
                  <TtsButton
                    text={submitted ? q.ttsText || q.correctAnswer : q.promptZh || q.ttsText || ''}
                    label="Nghe đọc"
                  />
                )}
              </div>

              {/* Prompt */}
              <div className="space-y-1">
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{q.prompt}</p>
                {q.promptZh && (
                  <p className="font-zh text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-relaxed pt-0.5">
                    {q.promptZh}
                  </p>
                )}
                {q.promptPinyin && (
                  <p className="text-xs sm:text-sm text-brand-600 dark:text-brand-400">{q.promptPinyin}</p>
                )}
              </div>

              {/* Input Area by Question Type */}
              {q.type === 'multiple_choice' && q.options && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt, oIdx) => {
                    const picked = userVal === opt;
                    const optIsRight = checkAnswerMatch(opt, q.correctAnswer, q.acceptedAnswers);
                    let cls =
                      'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/60 hover:border-brand-400';
                    if (submitted) {
                      if (optIsRight) {
                        cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 font-semibold';
                      } else if (picked) {
                        cls = 'border-red-500 bg-red-50 dark:bg-red-950/60 text-red-800 dark:text-red-200';
                      }
                    } else if (picked) {
                      cls = 'border-brand-600 bg-brand-50 dark:bg-brand-950/50 ring-1 ring-brand-500 font-semibold';
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={submitted}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                        className={`p-3 rounded-xl border text-left text-sm flex items-start gap-2.5 transition ${cls}`}
                      >
                        <span className="w-5 h-5 rounded-md bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                          {String.fromCharCode(65 + oIdx)}
                        </span>
                        <span className="font-zh leading-snug">{opt}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {(q.type === 'fill_blank' || q.type === 'error_correction') && (
                <div>
                  <input
                    type="text"
                    disabled={submitted}
                    value={userVal}
                    onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                    placeholder={
                      q.type === 'fill_blank'
                        ? 'Nhập chữ Hán hoặc Pinyin điền vào chỗ trống...'
                        : 'Nhập lại câu tiếng Trung đã sửa đúng...'
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm sm:text-base font-zh focus:outline-none focus:ring-2 focus:ring-brand-500 disabled:opacity-75"
                  />
                </div>
              )}

              {q.type === 'sentence_reorder' && q.words && (
                <div className="space-y-3">
                  {/* Built sentence box */}
                  <div className="min-h-[48px] rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 p-2.5 flex flex-wrap items-center gap-1.5">
                    {(reorderIndices[q.id] || []).length === 0 ? (
                      <span className="text-xs text-slate-400 px-1">
                        Bấm lần lượt các mảnh từ bên dưới để ghép thành câu hoàn chỉnh...
                      </span>
                    ) : (
                      (reorderIndices[q.id] || []).map((wIdx) => (
                        <button
                          key={wIdx}
                          type="button"
                          disabled={submitted}
                          onClick={() => handleToggleReorderWord(q, wIdx)}
                          className="px-3 py-1.5 rounded-lg bg-brand-600 text-white font-zh text-sm font-medium shadow-sm hover:bg-brand-700 transition"
                        >
                          {q.words?.[wIdx]}
                        </button>
                      ))
                    )}
                    {!submitted && (reorderIndices[q.id] || []).length > 0 && (
                      <button
                        type="button"
                        onClick={() => handleClearReorder(q.id)}
                        className="ml-auto text-xs text-slate-400 hover:text-red-500 font-semibold px-2"
                      >
                        Xóa lại
                      </button>
                    )}
                  </div>

                  {/* Word bank */}
                  <div className="flex flex-wrap gap-2">
                    {q.words.map((word, wIdx) => {
                      const used = (reorderIndices[q.id] || []).includes(wIdx);
                      return (
                        <button
                          key={wIdx}
                          type="button"
                          disabled={submitted || used}
                          onClick={() => handleToggleReorderWord(q, wIdx)}
                          className={`px-3.5 py-2 rounded-xl border font-zh text-sm font-medium transition ${
                            used
                              ? 'opacity-30 border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-800'
                              : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 hover:border-brand-500 hover:bg-brand-50/60 dark:hover:bg-brand-950/40 active:scale-95'
                          }`}
                        >
                          {word}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Post-Submit Explanation & Gemini AI Detailed Explain */}
              {submitted && (
                <div className="pt-3 border-t border-slate-200/70 dark:border-slate-800 space-y-2.5 text-xs sm:text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="font-semibold text-slate-500">Đáp án chuẩn: </span>
                      <span className="font-zh font-bold text-emerald-700 dark:text-emerald-300 text-base">
                        {q.correctAnswer}
                      </span>
                    </div>
                    <TtsButton text={q.ttsText || q.correctAnswer} label="Nghe đáp án" size="sm" />
                  </div>

                  <div className="rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 p-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    <b className="text-slate-900 dark:text-white">Giải thích: </b>
                    {q.explanation}
                  </div>

                  {/* Gemini AI Extra Explanation */}
                  <div>
                    {!aiExplanations[q.id] ? (
                      <button
                        type="button"
                        disabled={aiLoadingId === q.id}
                        onClick={() => handleAskAiExplain(q)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 text-xs font-semibold hover:bg-indigo-100 transition disabled:opacity-50"
                      >
                        {aiLoadingId === q.id ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Sparkles className="w-3.5 h-3.5" />
                        )}
                        <span>
                          {aiLoadingId === q.id
                            ? 'Gemini AI đang phân tích câu này...'
                            : 'Nhờ Gemini AI giải thích chi tiết hơn'}
                        </span>
                      </button>
                    ) : (
                      <div className="rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 p-3.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 whitespace-pre-line leading-relaxed">
                        <div className="font-bold text-indigo-700 dark:text-indigo-300 mb-1 inline-flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5" /> Phân tích chuyên sâu từ Gemini AI
                        </div>
                        <div>{aiExplanations[q.id]}</div>
                      </div>
                    )}
                    {aiErrorMap[q.id] && (
                      <p className="text-xs text-red-600 dark:text-red-400 mt-1.5">{aiErrorMap[q.id]}</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Submit / Pagination Actions */}
      <div className="sticky bottom-16 lg:bottom-4 z-20 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur border border-slate-200 dark:border-slate-800 p-3.5 shadow-lg flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300">
          {submitted && results ? (
            <span>
              Điểm số: <b className="text-emerald-600 dark:text-emerald-400">{results.score}/{totalQuestions} ({results.pct}%)</b>
            </span>
          ) : (
            <span>
              Tiến độ: <b>{answeredCount}</b> / {totalQuestions} câu đã điền
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {usePagination && page < totalPages && !submitted && (
            <button
              type="button"
              onClick={() => {
                setPage((p) => Math.min(totalPages, p + 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs sm:text-sm font-semibold"
            >
              Trang tiếp →
            </button>
          )}
          {!submitted ? (
            <button
              type="button"
              onClick={handleSubmit}
              className="px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow transition active:scale-95"
            >
              Nộp bài & Chấm điểm
            </button>
          ) : (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition"
            >
              <RotateCcw className="w-4 h-4" /> Làm lại
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
