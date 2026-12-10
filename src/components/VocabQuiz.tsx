import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Eye, EyeOff, RotateCcw, Trophy, Volume2, XCircle } from 'lucide-react';
import type { VocabWord } from '../types';
import { speakChinese } from '../services/tts';
import { TtsButton } from './TtsButton';
import { useApp } from '../context/AppContext';

export type VocabQuizMode = 'hanzi_to_vi' | 'vi_to_hanzi' | 'pinyin_to_hanzi' | 'listen_to_hanzi';

interface VocabQuizProps {
  pool: VocabWord[];
  distractorPool?: VocabWord[];
  title?: string;
}

interface QuizItem {
  target: VocabWord;
  options: VocabWord[];
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const VocabQuiz: React.FC<VocabQuizProps> = ({ pool, distractorPool, title }) => {
  const { toggleVocabMastered, masteredSet } = useApp();
  const [mode, setMode] = useState<VocabQuizMode>('hanzi_to_vi');
  const [countOption, setCountOption] = useState<'10' | '20' | '30' | 'all'>('20');
  const [hidePinyin, setHidePinyin] = useState(false);

  const [started, setStarted] = useState(false);
  const [items, setItems] = useState<QuizItem[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongWords, setWrongWords] = useState<VocabWord[]>([]);
  const [finished, setFinished] = useState(false);

  const fullDistractors = useMemo(
    () => (distractorPool && distractorPool.length >= 4 ? distractorPool : pool),
    [distractorPool, pool]
  );

  const startQuiz = (customWords?: VocabWord[]) => {
    const source = customWords && customWords.length > 0 ? customWords : pool;
    if (!source.length) return;
    const shuffled = shuffle(source);
    const limit =
      customWords || countOption === 'all'
        ? shuffled.length
        : Math.min(Number(countOption), shuffled.length);

    const chosen = shuffled.slice(0, limit);
    const built: QuizItem[] = chosen.map((target) => {
      const others = shuffle(fullDistractors.filter((w) => w.id !== target.id && w.hanzi !== target.hanzi)).slice(0, 3);
      return {
        target,
        options: shuffle([target, ...others]),
      };
    });

    setItems(built);
    setCurrentIdx(0);
    setSelectedId(null);
    setCorrectCount(0);
    setWrongWords([]);
    setFinished(false);
    setStarted(true);
  };

  // Auto-speak when in Listen mode
  useEffect(() => {
    if (started && !finished && mode === 'listen_to_hanzi' && items[currentIdx]) {
      speakChinese(items[currentIdx].target.hanzi);
    }
  }, [started, finished, mode, currentIdx, items]);

  if (!pool.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center text-slate-500">
        Chưa có từ vựng nào để tạo bài kiểm tra.
      </div>
    );
  }

  // Config Screen
  if (!started) {
    return (
      <div className="max-w-2xl mx-auto rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5 shadow-sm">
        <div>
          <h3 className="text-lg font-bold">{title || 'Trắc nghiệm dò từ vựng'}</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Đang có <b className="text-brand-600 dark:text-brand-400">{pool.length}</b> từ trong phạm vi kiểm tra.
          </p>
        </div>

        {/* 4 Quiz Modes */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-2">
            Chọn kiểu kiểm tra
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {[
              { id: 'hanzi_to_vi', label: 'Chữ Hán → Nghĩa Việt', desc: 'Nhìn chữ Hán chọn nghĩa tiếng Việt' },
              { id: 'vi_to_hanzi', label: 'Nghĩa Việt → Chữ Hán', desc: 'Nhìn nghĩa tiếng Việt chọn chữ Hán' },
              { id: 'pinyin_to_hanzi', label: 'Pinyin → Chữ Hán', desc: 'Nhìn phiên âm Pinyin chọn đúng mặt chữ' },
              { id: 'listen_to_hanzi', label: 'Nghe → Chọn Chữ Hán', desc: 'Nghe phát âm zh-CN và nhận diện chữ Hán' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id as VocabQuizMode)}
                className={`text-left p-3 rounded-xl border transition ${
                  mode === m.id
                    ? 'border-brand-500 bg-brand-50/80 dark:bg-brand-950/50 ring-1 ring-brand-500'
                    : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                }`}
              >
                <div className="font-semibold text-sm">{m.label}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{m.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Count & Hide Pinyin */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
              Số câu hỏi
            </label>
            <div className="flex items-center gap-1.5">
              {(['10', '20', '30', 'all'] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setCountOption(opt)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                    countOption === opt
                      ? 'bg-brand-600 text-white border-brand-600'
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {opt === 'all' ? `Tất cả (${pool.length})` : `${opt} câu`}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setHidePinyin((v) => !v)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
              hidePinyin
                ? 'bg-amber-50 border-amber-300 text-amber-800 dark:bg-amber-950/50 dark:border-amber-700 dark:text-amber-300'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
            }`}
          >
            {hidePinyin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span>{hidePinyin ? 'Ẩn Pinyin (Luyện mặt chữ)' : 'Hiện Pinyin gợi ý'}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => startQuiz()}
          className="w-full py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow-sm transition active:scale-[0.99]"
        >
          Bắt đầu dò bài ngay
        </button>
      </div>
    );
  }

  // Result Summary
  if (finished) {
    const pct = items.length ? Math.round((correctCount / items.length) * 100) : 0;
    return (
      <div className="max-w-2xl mx-auto rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-5 shadow-sm">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center">
            <Trophy className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold">Hoàn thành lượt dò từ!</h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Bạn trả lời đúng <b className="text-emerald-600 dark:text-emerald-400 text-lg">{correctCount} / {items.length}</b> câu ({pct}%)
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {wrongWords.length > 0 && (
            <button
              type="button"
              onClick={() => startQuiz(wrongWords)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm transition"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Dò lại {wrongWords.length} từ làm sai</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => startQuiz()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-semibold text-sm hover:bg-slate-50 dark:hover:bg-slate-700"
          >
            <span>Làm lượt mới</span>
          </button>
          <button
            type="button"
            onClick={() => setStarted(false)}
            className="px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            Đổi kiểu dò
          </button>
        </div>

        {wrongWords.length > 0 && (
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <h4 className="font-bold text-sm text-red-600 dark:text-red-400">
              Danh sách từ làm sai cần ôn kỹ ({wrongWords.length} từ):
            </h4>
            <div className="divide-y divide-slate-100 dark:divide-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
              {wrongWords.map((w) => (
                <div key={w.id} className="p-3 flex items-center justify-between gap-3 bg-slate-50/50 dark:bg-slate-900">
                  <div>
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span className="font-zh text-lg font-bold">{w.hanzi}</span>
                      <span className="text-xs font-medium text-brand-600 dark:text-brand-400">{w.pinyin}</span>
                      <span className="text-xs text-amber-700 dark:text-amber-400">[{w.hanViet}]</span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300">{w.meaning}</p>
                  </div>
                  <TtsButton text={w.hanzi} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Active Question
  const current = items[currentIdx];
  const answered = selectedId !== null;
  const isRight = selectedId === current.target.id;

  const handleChoose = (opt: VocabWord) => {
    if (answered) return;
    setSelectedId(opt.id);
    if (opt.id === current.target.id) {
      setCorrectCount((c) => c + 1);
    } else {
      setWrongWords((prev) => (prev.some((w) => w.id === current.target.id) ? prev : [...prev, current.target]));
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 >= items.length) {
      setFinished(true);
    } else {
      setCurrentIdx((i) => i + 1);
      setSelectedId(null);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <div className="flex items-center justify-between text-xs font-medium text-slate-500">
        <span>
          Câu <b>{currentIdx + 1}</b> / {items.length}
        </span>
        <div className="flex items-center gap-3">
          <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Đúng: {correctCount}</span>
          <button type="button" onClick={() => setStarted(false)} className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200">
            Thoát
          </button>
        </div>
      </div>

      <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
        <div
          className="h-full bg-brand-600 transition-all"
          style={{ width: `${((currentIdx + 1) / items.length) * 100}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 text-center space-y-3 shadow-sm">
        <div className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
          {mode === 'hanzi_to_vi' && 'Chọn nghĩa tiếng Việt đúng'}
          {mode === 'vi_to_hanzi' && 'Chọn Chữ Hán đúng với nghĩa sau'}
          {mode === 'pinyin_to_hanzi' && 'Chọn Chữ Hán khớp với Pinyin sau'}
          {mode === 'listen_to_hanzi' && 'Nghe phát âm và chọn Chữ Hán đúng'}
        </div>

        {mode === 'hanzi_to_vi' && (
          <div>
            <div className="font-zh text-5xl font-bold text-slate-900 dark:text-white">{current.target.hanzi}</div>
            {!hidePinyin && (
              <div className="text-base text-brand-600 dark:text-brand-400 font-medium mt-1.5">{current.target.pinyin}</div>
            )}
            <div className="mt-3">
              <TtsButton text={current.target.hanzi} label="Nghe đọc" />
            </div>
          </div>
        )}

        {mode === 'vi_to_hanzi' && (
          <div>
            <div className="text-2xl font-bold text-slate-900 dark:text-white">{current.target.meaning}</div>
            <div className="text-xs text-slate-500 mt-1">
              ({current.target.pos} • Hán Việt: {current.target.hanViet})
            </div>
          </div>
        )}

        {mode === 'pinyin_to_hanzi' && (
          <div className="space-y-2">
            <div className="text-3xl font-bold text-brand-600 dark:text-brand-400">{current.target.pinyin}</div>
            <TtsButton text={current.target.hanzi} label="Nghe phát âm" />
          </div>
        )}

        {mode === 'listen_to_hanzi' && (
          <div className="py-3 flex flex-col items-center gap-2.5">
            <button
              type="button"
              onClick={() => speakChinese(current.target.hanzi)}
              className="w-16 h-16 rounded-full bg-brand-600 hover:bg-brand-700 text-white flex items-center justify-center shadow-lg transition active:scale-95"
            >
              <Volume2 className="w-8 h-8" />
            </button>
            <div className="flex items-center gap-2">
              <TtsButton text={current.target.hanzi} rate={1.0} label="Đọc thường 1.0x" />
              <TtsButton text={current.target.hanzi} rate={0.75} label="Đọc chậm 0.75x" variant="ghost" />
            </div>
          </div>
        )}
      </div>

      {/* Options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {current.options.map((opt) => {
          const isTarget = opt.id === current.target.id;
          const isPicked = opt.id === selectedId;
          let style =
            'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-brand-400 dark:hover:border-brand-500';
          if (answered) {
            if (isTarget) {
              style = 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-200';
            } else if (isPicked) {
              style = 'bg-red-50 dark:bg-red-950/60 border-red-500 text-red-900 dark:text-red-200';
            } else {
              style = 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 opacity-55';
            }
          }

          return (
            <button
              key={opt.id}
              type="button"
              disabled={answered}
              onClick={() => handleChoose(opt)}
              className={`p-4 rounded-2xl border text-left transition flex items-center justify-between gap-2 ${style}`}
            >
              <div>
                {mode === 'hanzi_to_vi' ? (
                  <div className="font-semibold text-sm sm:text-base">{opt.meaning}</div>
                ) : (
                  <div>
                    <div className="font-zh text-2xl font-bold">{opt.hanzi}</div>
                    {(!hidePinyin || answered) && (
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {opt.pinyin} {answered ? `• ${opt.meaning}` : ''}
                      </div>
                    )}
                  </div>
                )}
              </div>
              {answered && isTarget && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
              {answered && isPicked && !isTarget && <XCircle className="w-5 h-5 text-red-600 shrink-0" />}
            </button>
          );
        })}
      </div>

      {/* Feedback & Next */}
      {answered && (
        <div className="rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5 text-sm">
            <div className={`font-bold ${isRight ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
              {isRight ? 'Chính xác!' : 'Chưa đúng — ghi nhớ ngay nhé:'}
            </div>
            <div>
              <span className="font-zh font-bold text-base mr-2">{current.target.hanzi}</span>
              <span className="text-brand-600 dark:text-brand-400 font-medium mr-2">{current.target.pinyin}</span>
              <span className="text-slate-600 dark:text-slate-300">[{current.target.hanViet}] — {current.target.meaning}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => toggleVocabMastered(current.target.id)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold border transition ${
                masteredSet.has(current.target.id)
                  ? 'bg-emerald-100 border-emerald-300 text-emerald-800 dark:bg-emerald-950/60 dark:border-emerald-700 dark:text-emerald-300'
                  : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700'
              }`}
            >
              {masteredSet.has(current.target.id) ? '✓ Đã thuộc' : '+ Đã thuộc'}
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold transition"
            >
              {currentIdx + 1 >= items.length ? 'Xem kết quả' : 'Câu tiếp →'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
