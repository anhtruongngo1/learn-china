import React, { useEffect, useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, Eye, EyeOff, RotateCcw, Shuffle } from 'lucide-react';
import type { VocabWord } from '../types';
import { TtsButton } from './TtsButton';
import { useApp } from '../context/AppContext';
import { formatHskLabel } from '../data/hsk30';

interface FlashcardDeckProps {
  words: VocabWord[];
  title?: string;
}

export const FlashcardDeck: React.FC<FlashcardDeckProps> = ({ words, title }) => {
  const { masteredSet, toggleVocabMastered } = useApp();
  const [deck, setDeck] = useState<VocabWord[]>(words);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [hidePinyinFront, setHidePinyinFront] = useState(false);

  useEffect(() => {
    setDeck(words);
    setIndex(0);
    setFlipped(false);
  }, [words]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.code === 'ArrowRight') {
        setIndex((i) => Math.min(deck.length - 1, i + 1));
        setFlipped(false);
      } else if (e.code === 'ArrowLeft') {
        setIndex((i) => Math.max(0, i - 1));
        setFlipped(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [deck.length]);

  if (!deck.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center text-slate-500">
        Không có từ vựng nào trong bộ thẻ này.
      </div>
    );
  }

  const card = deck[Math.min(index, deck.length - 1)];
  const isMastered = masteredSet.has(card.id);

  const handleShuffle = () => {
    const copy = [...deck];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setDeck(copy);
    setIndex(0);
    setFlipped(false);
  };

  return (
    <div className="space-y-4 max-w-2xl mx-auto">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-sm font-semibold text-slate-700 dark:text-slate-200">
          {title ? `${title} • ` : ''}Thẻ {index + 1} / {deck.length}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setHidePinyinFront((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition ${
              hidePinyinFront
                ? 'bg-brand-50 border-brand-200 text-brand-700 dark:bg-brand-950/50 dark:border-brand-800 dark:text-brand-300'
                : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700'
            }`}
          >
            {hidePinyinFront ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{hidePinyinFront ? 'Đang ẩn Pinyin' : 'Hiện Pinyin'}</span>
          </button>
          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>Trộn thẻ</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setIndex(0);
              setFlipped(false);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Đầu</span>
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
        <div
          className="h-full bg-brand-600 transition-all duration-300"
          style={{ width: `${((index + 1) / deck.length) * 100}%` }}
        />
      </div>

      {/* 3D Flip Card */}
      <div
        className="perspective-1000 cursor-pointer select-none"
        onClick={() => setFlipped((f) => !f)}
      >
        <div
          className={`relative w-full min-h-[320px] sm:min-h-[340px] transition-transform duration-500 transform-style-3d ${
            flipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* Front */}
          <div className="absolute inset-0 backface-hidden rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg p-6 sm:p-8 flex flex-col items-center justify-between">
            <div className="w-full flex items-center justify-between text-xs text-slate-400">
              <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium">
                {formatHskLabel(card.hsk)} • Quyển {card.book} • Bài {card.lesson}
              </span>
              {isMastered && (
                <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
                  <CheckCircle2 className="w-4 h-4" /> Đã thuộc
                </span>
              )}
            </div>

            <div className="text-center my-auto space-y-3">
              <div className="font-zh text-5xl sm:text-6xl font-bold text-slate-900 dark:text-white tracking-wide">
                {card.hanzi}
              </div>
              {!hidePinyinFront && (
                <div className="text-xl text-brand-600 dark:text-brand-400 font-medium">
                  {card.pinyin}
                </div>
              )}
              <div className="flex items-center justify-center gap-2 pt-2">
                <TtsButton text={card.hanzi} rate={1.0} label="Đọc 1.0x" size="md" />
                <TtsButton text={card.hanzi} rate={0.75} label="Chậm 0.75x" size="md" variant="ghost" />
              </div>
            </div>

            <p className="text-xs text-slate-400">Chạm vào thẻ (hoặc phím Space) để lật xem nghĩa & ví dụ</p>
          </div>

          {/* Back */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl bg-gradient-to-br from-white to-brand-50/40 dark:from-slate-900 dark:to-slate-900 border-2 border-brand-200 dark:border-brand-900 shadow-lg p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-baseline gap-2.5 flex-wrap">
                  <span className="font-zh text-3xl font-bold text-slate-900 dark:text-white">{card.hanzi}</span>
                  <span className="text-lg font-medium text-brand-600 dark:text-brand-400">{card.pinyin}</span>
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">
                  <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300 font-semibold">
                    Hán Việt: {card.hanViet}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {card.pos}
                  </span>
                </div>
              </div>
              <TtsButton text={card.hanzi} size="md" />
            </div>

            <div className="my-4 space-y-3">
              <div className="text-xl font-bold text-slate-900 dark:text-white">{card.meaning}</div>

              <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 p-3.5 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Câu ví dụ</span>
                  <TtsButton text={card.example.hanzi} size="sm" label="Nghe câu" />
                </div>
                <p className="font-zh text-base font-medium text-slate-900 dark:text-white">{card.example.hanzi}</p>
                <p className="text-xs text-brand-600 dark:text-brand-400">{card.example.pinyin}</p>
                <p className="text-xs text-slate-600 dark:text-slate-300">{card.example.meaning}</p>
              </div>
            </div>

            <p className="text-center text-xs text-slate-400">Chạm để lật lại mặt trước</p>
          </div>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          disabled={index === 0}
          onClick={() => {
            setIndex((i) => Math.max(0, i - 1));
            setFlipped(false);
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-medium text-sm disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Thẻ trước</span>
        </button>

        <button
          type="button"
          onClick={() => toggleVocabMastered(card.id)}
          className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-semibold text-sm transition ${
            isMastered
              ? 'bg-emerald-600 text-white hover:bg-emerald-700'
              : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-emerald-100 dark:hover:bg-emerald-950/60'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{isMastered ? 'Đã thuộc từ này' : 'Đánh dấu Đã thuộc'}</span>
        </button>

        <button
          type="button"
          disabled={index >= deck.length - 1}
          onClick={() => {
            setIndex((i) => Math.min(deck.length - 1, i + 1));
            setFlipped(false);
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-medium text-sm disabled:opacity-40 transition"
        >
          <span>Thẻ tiếp</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
