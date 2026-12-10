import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  BookCheck,
  CheckCircle2,
  ClipboardList,
  Eye,
  EyeOff,
  Play,
  Square,
  Target,
} from 'lucide-react';
import type { LessonItem } from '../types';
import { BOOK_META } from '../data/lessons';
import { formatHskLabel, getHskTierLabel } from '../data/hsk30';
import { TtsButton } from './TtsButton';
import { speakSequence, stopSpeaking } from '../services/tts';
import { useApp } from '../context/AppContext';

interface LessonDetailViewProps {
  lesson: LessonItem;
}

export const LessonDetailView: React.FC<LessonDetailViewProps> = ({ lesson }) => {
  const { completedLessonSet, toggleLessonCompleted, settings } = useApp();
  const [showPinyin, setShowPinyin] = useState(true);
  const [showMeaning, setShowMeaning] = useState(true);
  const [playingLineIdx, setPlayingLineIdx] = useState(-1);
  const cancelSeqRef = useRef<(() => void) | null>(null);

  const isCompleted = completedLessonSet.has(lesson.id);
  const bookInfo = BOOK_META[lesson.book];

  useEffect(() => {
    return () => {
      cancelSeqRef.current?.();
      stopSpeaking();
    };
  }, [lesson.id]);

  const handleTogglePlayAll = () => {
    if (playingLineIdx >= 0) {
      cancelSeqRef.current?.();
      cancelSeqRef.current = null;
      setPlayingLineIdx(-1);
      return;
    }
    const texts = lesson.dialogue.map((d) => d.hanzi);
    cancelSeqRef.current = speakSequence(
      texts,
      settings.ttsRate,
      (idx) => setPlayingLineIdx(idx),
      () => {
        cancelSeqRef.current = null;
        setPlayingLineIdx(-1);
      }
    );
  };

  return (
    <div className="space-y-5">
      {/* Header Card */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300">
                {bookInfo.name} • Bài {lesson.lessonNumber}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                {formatHskLabel(lesson.hsk)} • {getHskTierLabel(lesson.hsk)}
              </span>
              {isCompleted && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Đã nắm chắc
                </span>
              )}
            </div>
            <h2 className="font-zh text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white pt-1">
              {lesson.titleZh}
            </h2>
            <p className="text-sm font-medium text-brand-600 dark:text-brand-400">{lesson.titlePinyin}</p>
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{lesson.titleVi}</p>
          </div>

          <TtsButton text={lesson.titleZh} label="Nghe tiêu đề" size="md" />
        </div>

        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{lesson.summary}</p>

        {/* Objectives */}
        <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3.5 space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
            <Target className="w-4 h-4 text-brand-600 dark:text-brand-400" />
            <span>Mục tiêu bài học</span>
          </div>
          <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300 list-disc pl-5">
            {lesson.objectives.map((obj, idx) => (
              <li key={idx}>{obj}</li>
            ))}
          </ul>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => toggleLessonCompleted(lesson.id)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
              isCompleted
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                : 'bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700'
            }`}
          >
            <BookCheck className="w-4 h-4" />
            <span>{isCompleted ? 'Đã nắm chắc bài này' : 'Đánh dấu Đã nắm chắc bài này'}</span>
          </button>

          {lesson.linkedExerciseId && (
            <Link
              to={`/practice/${lesson.linkedExerciseId}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs sm:text-sm font-semibold transition"
            >
              <ClipboardList className="w-4 h-4" />
              <span>Luyện bài tập chuẩn {formatHskLabel(lesson.hsk)}</span>
            </Link>
          )}
        </div>
      </div>

      {/* Dialogue / Reading Text */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div>
            <h3 className="font-bold text-base">Bài khóa / Hội thoại mẫu</h3>
            <p className="text-xs text-slate-500">Ẩn Pinyin hoặc nghĩa Việt để luyện đọc mặt chữ Hán</p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={handleTogglePlayAll}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                playingLineIdx >= 0
                  ? 'bg-red-600 text-white'
                  : 'bg-brand-600 hover:bg-brand-700 text-white'
              }`}
            >
              {playingLineIdx >= 0 ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{playingLineIdx >= 0 ? 'Dừng đọc' : 'Nghe cả bài'}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowPinyin((v) => !v)}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-medium border transition ${
                showPinyin
                  ? 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                  : 'bg-amber-50 border-amber-300 text-amber-800 dark:bg-amber-950/60 dark:border-amber-700 dark:text-amber-300'
              }`}
            >
              {showPinyin ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              <span>{showPinyin ? 'Ẩn Pinyin' : 'Hiện Pinyin'}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowMeaning((v) => !v)}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-medium border transition ${
                showMeaning
                  ? 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                  : 'bg-amber-50 border-amber-300 text-amber-800 dark:bg-amber-950/60 dark:border-amber-700 dark:text-amber-300'
              }`}
            >
              {showMeaning ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              <span>{showMeaning ? 'Ẩn nghĩa Việt' : 'Hiện nghĩa Việt'}</span>
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {lesson.dialogue.map((line, idx) => (
            <div
              key={idx}
              className={`rounded-xl border p-3.5 transition ${
                playingLineIdx === idx
                  ? 'border-brand-500 bg-brand-50/70 dark:bg-brand-950/40 ring-1 ring-brand-400'
                  : 'border-slate-200/80 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1 flex-1">
                  <span className="inline-block text-[11px] font-bold text-brand-700 dark:text-brand-300 bg-brand-100/70 dark:bg-brand-950/60 px-2 py-0.5 rounded-md">
                    {line.speaker}
                  </span>
                  <p className="font-zh text-lg sm:text-xl font-medium text-slate-900 dark:text-white leading-relaxed pt-0.5">
                    {line.hanzi}
                  </p>
                  {showPinyin && (
                    <p className="text-xs sm:text-sm text-brand-600 dark:text-brand-400">{line.pinyin}</p>
                  )}
                  {showMeaning && (
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">{line.meaning}</p>
                  )}
                </div>
                <div className="flex flex-col gap-1 shrink-0">
                  <TtsButton text={line.hanzi} rate={1.0} title="Đọc thường 1.0x" />
                  <TtsButton text={line.hanzi} rate={0.75} label="0.75x" variant="ghost" title="Đọc chậm 0.75x" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Grammar Points */}
      <div className="space-y-3.5">
        <h3 className="font-bold text-base px-1">Ngữ pháp trọng tâm của bài ({lesson.grammar.length} điểm)</h3>
        {lesson.grammar.map((g, idx) => (
          <div
            key={idx}
            className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-3"
          >
            <h4 className="font-bold text-base text-slate-900 dark:text-white">
              {idx + 1}. {g.title}
            </h4>

            <div className="rounded-xl bg-brand-50/80 dark:bg-brand-950/40 border border-brand-200/80 dark:border-brand-900 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-brand-800 dark:text-brand-200 font-zh">
              Công thức: {g.formula}
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
              {g.explanation}
            </p>

            {/* Examples */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Ví dụ minh họa</div>
              {g.examples.map((ex, exIdx) => (
                <div
                  key={exIdx}
                  className="rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70 p-3 flex items-start justify-between gap-2"
                >
                  <div className="space-y-0.5">
                    <p className="font-zh text-base font-medium text-slate-900 dark:text-white">{ex.hanzi}</p>
                    <p className="text-xs text-brand-600 dark:text-brand-400">{ex.pinyin}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-300">{ex.meaning}</p>
                  </div>
                  <TtsButton text={ex.hanzi} />
                </div>
              ))}
            </div>

            {/* Pitfalls */}
            {g.pitfalls && g.pitfalls.length > 0 && (
              <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 p-3.5 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>Bẫy hay nhầm cần tránh</span>
                </div>
                <ul className="space-y-1 text-xs text-amber-900 dark:text-amber-200 list-disc pl-5">
                  {g.pitfalls.map((p, pIdx) => (
                    <li key={pIdx}>{p}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
