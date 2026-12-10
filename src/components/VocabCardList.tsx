import React, { useState } from 'react';
import { CheckCircle2, Trash2 } from 'lucide-react';
import type { VocabWord } from '../types';
import { TtsButton } from './TtsButton';
import { useApp } from '../context/AppContext';
import { formatHskLabel } from '../data/hsk30';

interface VocabCardListProps {
  words: VocabWord[];
  hidePinyin?: boolean;
  pageSize?: number;
}

export const VocabCardList: React.FC<VocabCardListProps> = ({
  words,
  hidePinyin = false,
  pageSize = 60,
}) => {
  const { masteredSet, toggleVocabMastered, deleteCustomVocab } = useApp();
  const [visibleCount, setVisibleCount] = useState(pageSize);

  const displayed = words.slice(0, visibleCount);

  if (!words.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center text-sm text-slate-500">
        Không tìm thấy từ vựng phù hợp với bộ lọc hiện tại.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {displayed.map((w) => {
          const isMastered = masteredSet.has(w.id);
          return (
            <div
              key={w.id}
              className={`rounded-2xl border p-4 transition flex flex-col justify-between gap-3 ${
                isMastered
                  ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-brand-300 dark:hover:border-brand-800'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-baseline gap-2.5 flex-wrap">
                    <span className="font-zh text-2xl font-bold text-slate-900 dark:text-white">{w.hanzi}</span>
                    {!hidePinyin && (
                      <span className="text-sm font-semibold text-brand-600 dark:text-brand-400">{w.pinyin}</span>
                    )}
                    <span className="text-xs px-2 py-0.5 rounded-md bg-amber-100/80 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 font-medium">
                      {w.hanViet}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                    <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-medium">{w.pos}</span>
                    <span>Quyển {w.book} • Bài {w.lesson}</span>
                    <span className="text-brand-600 dark:text-brand-400 font-semibold">{formatHskLabel(w.hsk)}</span>
                    {w.isCustom && (
                      <span className="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 font-semibold">
                        Tự thêm
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-100 pt-0.5">{w.meaning}</p>
                </div>

                <div className="flex flex-col items-end gap-1.5 shrink-0">
                  <div className="flex items-center gap-1">
                    <TtsButton text={w.hanzi} rate={1.0} title="Nghe thường 1.0x" />
                    <TtsButton text={w.hanzi} rate={0.75} label="0.75x" variant="ghost" title="Nghe chậm 0.75x" />
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => toggleVocabMastered(w.id)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition ${
                        isMastered
                          ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-emerald-100 dark:hover:bg-emerald-950/50'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{isMastered ? 'Đã thuộc' : 'Thuộc'}</span>
                    </button>
                    {w.isCustom && (
                      <button
                        type="button"
                        onClick={() => deleteCustomVocab(w.id)}
                        title="Xóa từ tự thêm"
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Example Sentence */}
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 px-3 py-2 flex items-start justify-between gap-2 text-xs">
                <div className="space-y-0.5 min-w-0">
                  <p className="font-zh text-sm text-slate-800 dark:text-slate-100">{w.example.hanzi}</p>
                  {!hidePinyin && (
                    <p className="text-[11px] text-brand-600 dark:text-brand-400">{w.example.pinyin}</p>
                  )}
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">{w.example.meaning}</p>
                </div>
                <TtsButton text={w.example.hanzi} size="sm" variant="ghost" title="Nghe câu ví dụ" />
              </div>
            </div>
          );
        })}
      </div>

      {words.length > visibleCount && (
        <div className="text-center pt-2">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + pageSize)}
            className="px-5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition"
          >
            Xem thêm ({words.length - visibleCount} từ còn lại)
          </button>
        </div>
      )}
    </div>
  );
};
