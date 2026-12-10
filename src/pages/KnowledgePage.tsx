import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  PenTool,
  Search,
  Volume2,
} from 'lucide-react';
import {
  BASIC_STROKES,
  FINALS,
  INITIALS,
  PINYIN_WRITING_RULES,
  RADICALS,
  STROKE_ORDER_RULES,
  TONES,
  TONE_SANDHI_RULES,
} from '../data/pinyinAndRadicals';
import { ALL_LESSONS } from '../data/lessons';
import { HSK30_GROUPS, formatHskLabel, getHskGroupKey } from '../data/hsk30';
import { speakChinese } from '../services/tts';
import { LessonDetailView } from '../components/LessonDetailView';
import { useApp } from '../context/AppContext';
import { stripPinyinTones, stripVietnameseTones } from '../utils/text';

export const KnowledgePage: React.FC = () => {
  const { completedLessonSet } = useApp();
  const navigate = useNavigate();

  const [mainTab, setMainTab] = useState<'curriculum' | 'pinyin' | 'radicals'>('curriculum');
  const [selectedHskGroup, setSelectedHskGroup] = useState<'all' | '1' | '2' | '3' | '4' | '5' | '6' | '7-9'>('all');
  const [selectedLessonId, setSelectedLessonId] = useState<string>(ALL_LESSONS[0].id);
  const [radicalQuery, setRadicalQuery] = useState('');

  const filteredLessons = useMemo(() => {
    if (selectedHskGroup === 'all') return ALL_LESSONS;
    return ALL_LESSONS.filter((l) => getHskGroupKey(l.hsk) === selectedHskGroup);
  }, [selectedHskGroup]);

  const activeLesson = useMemo(
    () => ALL_LESSONS.find((l) => l.id === selectedLessonId) || filteredLessons[0] || ALL_LESSONS[0],
    [selectedLessonId, filteredLessons]
  );

  const filteredRadicals = useMemo(() => {
    const q = radicalQuery.trim();
    if (!q) return RADICALS;
    const qNorm = stripVietnameseTones(q);
    const qPy = stripPinyinTones(q);
    return RADICALS.filter(
      (r) =>
        r.char.includes(q) ||
        (r.variant && r.variant.includes(q)) ||
        stripPinyinTones(r.pinyin).includes(qPy) ||
        stripVietnameseTones(r.hanViet).includes(qNorm) ||
        stripVietnameseTones(r.meaning).includes(qNorm) ||
        r.examples.some((ex) => ex.includes(q))
    );
  }, [radicalQuery]);

  const handleOpenLesson = (id: string) => {
    setSelectedLessonId(id);
    if (window.innerWidth < 1024) {
      navigate(`/knowledge/lesson/${id}`);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header & Section Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Kiến thức & Giáo trình HSK 3.0 (1 → 9)</h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Nền tảng Pinyin, 80 Bộ thủ, Nét viết & Hệ thống bài khóa + ngữ pháp chuẩn HSK 1 → HSK 9 (ưu tiên sâu HSK 1–4)
          </p>
        </div>

        <div className="inline-flex p-1 rounded-2xl bg-slate-200/70 dark:bg-slate-800/80 self-start">
          {[
            { id: 'curriculum', label: 'Bài học HSK 1–9', icon: BookOpen },
            { id: 'pinyin', label: 'Pinyin & Thanh điệu', icon: Volume2 },
            { id: 'radicals', label: 'Bộ thủ & Nét viết', icon: PenTool },
          ].map((t) => {
            const Icon = t.icon;
            const active = mainTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setMainTab(t.id as typeof mainTab)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
                  active
                    ? 'bg-white dark:bg-slate-900 text-brand-700 dark:text-brand-300 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ==================== TAB 1: GIÁO TRÌNH HÁN NGỮ 3.0 (6 QUYỂN) ==================== */}
      {mainTab === 'curriculum' && (
        <div className="space-y-4">
          {/* HSK 3.0 (1 -> 9) Level Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setSelectedHskGroup('all')}
              className={`shrink-0 px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition ${
                selectedHskGroup === 'all'
                  ? 'bg-brand-600 text-white border-brand-600'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
              }`}
            >
              Tất cả HSK 1–9 ({ALL_LESSONS.length})
            </button>
            {HSK30_GROUPS.map((g) => {
              const count = ALL_LESSONS.filter((l) => getHskGroupKey(l.hsk) === g.key).length;
              if (count === 0) return null;
              return (
                <button
                  key={g.key}
                  type="button"
                  onClick={() => {
                    setSelectedHskGroup(g.key);
                    const first = ALL_LESSONS.find((l) => getHskGroupKey(l.hsk) === g.key);
                    if (first) setSelectedLessonId(first.id);
                  }}
                  className={`shrink-0 px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition ${
                    selectedHskGroup === g.key
                      ? 'bg-brand-600 text-white border-brand-600'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-brand-300'
                  }`}
                >
                  {g.label} ({count})
                </button>
              );
            })}
          </div>

          {/* 2-Column Split on Desktop; List -> Detail Page on Mobile */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left Column: Lesson List */}
            <div className="lg:col-span-4 space-y-2.5 lg:sticky lg:top-20 lg:max-h-[calc(100vh-110px)] lg:overflow-y-auto pr-0.5">
              {filteredLessons.map((lesson) => {
                const isSelected = activeLesson.id === lesson.id;
                const isDone = completedLessonSet.has(lesson.id);
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => handleOpenLesson(lesson.id)}
                    className={`w-full text-left rounded-2xl border p-3.5 transition flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'lg:border-brand-500 lg:bg-brand-50/70 dark:lg:bg-brand-950/40 lg:ring-1 lg:ring-brand-500 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-brand-300 dark:hover:border-brand-700'
                    }`}
                  >
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                        <span className="px-2 py-0.5 rounded-md bg-amber-100/80 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 font-bold">
                          {formatHskLabel(lesson.hsk)}
                        </span>
                        <span className="text-slate-400">Q{lesson.book} • Bài {lesson.lessonNumber}</span>
                        {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
                      </div>
                      <div className="font-zh font-bold text-base text-slate-900 dark:text-white truncate">
                        {lesson.titleZh}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 truncate">{lesson.titleVi}</div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                  </button>
                );
              })}
            </div>

            {/* Right Column (Desktop Only): Full Lesson Detail */}
            <div className="hidden lg:block lg:col-span-8">
              <LessonDetailView lesson={activeLesson} />
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 2: PINYIN, THANH ĐIỆU & BIẾN ĐIỆU ==================== */}
      {mainTab === 'pinyin' && (
        <div className="space-y-6">
          {/* 4 Tones + Neutral Tone with SVG Pitch Chart */}
          <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-bold text-base">4 Thanh điệu chính & Thanh nhẹ</h2>
                <p className="text-xs text-slate-500">Bấm vào từng thanh để nghe phát âm mẫu chuẩn Bắc Kinh (zh-CN)</p>
              </div>
              {/* Compact Tone Pitch SVG */}
              <svg viewBox="0 0 260 64" className="w-56 h-14 text-brand-600 dark:text-brand-400">
                <line x1="8" y1="10" x2="252" y2="10" stroke="currentColor" strokeOpacity="0.15" strokeDasharray="3 3" />
                <line x1="8" y1="54" x2="252" y2="54" stroke="currentColor" strokeOpacity="0.15" strokeDasharray="3 3" />
                {/* Tone 1 (55) */}
                <path d="M 14 14 L 58 14" stroke="#dc2626" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                <text x="36" y="61" textAnchor="middle" fontSize="9" fill="currentColor">1 (55)</text>
                {/* Tone 2 (35) */}
                <path d="M 76 34 L 120 14" stroke="#0284c7" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                <text x="98" y="61" textAnchor="middle" fontSize="9" fill="currentColor">2 (35)</text>
                {/* Tone 3 (214) */}
                <path d="M 138 40 Q 158 56 182 22" stroke="#16a34a" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                <text x="160" y="61" textAnchor="middle" fontSize="9" fill="currentColor">3 (214)</text>
                {/* Tone 4 (51) */}
                <path d="M 202 14 L 246 50" stroke="#9333ea" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                <text x="224" y="61" textAnchor="middle" fontSize="9" fill="currentColor">4 (51)</text>
              </svg>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {TONES.map((t) => (
                <button
                  key={t.number}
                  type="button"
                  onClick={() => speakChinese(t.exampleZh)}
                  className="text-left rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 hover:border-brand-400 hover:bg-brand-50/40 dark:hover:bg-brand-950/30 transition space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-brand-700 dark:text-brand-300">{t.name}</span>
                    <Volume2 className="w-3.5 h-3.5 text-brand-600" />
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-zh text-2xl font-bold">{t.exampleZh}</span>
                    <span className="text-base font-bold text-brand-600 dark:text-brand-400">{t.examplePinyin}</span>
                    <span className="text-xs text-slate-500">({t.exampleMeaning})</span>
                  </div>
                  <div className="text-[11px] font-semibold text-amber-700 dark:text-amber-400">{t.pitch}</div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">{t.description}</p>
                </button>
              ))}
            </div>
          </section>

          {/* 21 Thanh mẫu */}
          <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-3">
            <div>
              <h2 className="font-bold text-base">Bảng 21 Thanh mẫu (Phụ âm đầu)</h2>
              <p className="text-xs text-slate-500">Chạm vào từng ô để nghe đọc mẫu (zh-CN) & xem mẹo phát âm cho người Việt</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2.5">
              {INITIALS.map((item) => (
                <button
                  key={item.symbol}
                  type="button"
                  onClick={() => speakChinese(item.ttsText)}
                  className="text-left rounded-xl border border-slate-200 dark:border-slate-800 p-3 hover:border-brand-500 hover:bg-brand-50/50 dark:hover:bg-brand-950/30 transition active:scale-95"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-extrabold text-brand-700 dark:text-brand-300">{item.symbol}</span>
                    <Volume2 className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                  <div className="text-[11px] font-zh font-semibold text-slate-800 dark:text-slate-200 mt-1">
                    {item.exampleZh} <span className="text-brand-600 dark:text-brand-400 font-sans">({item.examplePinyin})</span>
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 leading-snug">{item.guideVi}</div>
                </button>
              ))}
            </div>
          </section>

          {/* 36 Vận mẫu */}
          <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-3">
            <div>
              <h2 className="font-bold text-base">Bảng 36 Vận mẫu (Nguyên âm & Vần)</h2>
              <p className="text-xs text-slate-500">Bao gồm 6 vận mẫu đơn, 13 vận mẫu kép, 16 vận mẫu mũi và âm cuốn lưỡi er</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
              {FINALS.map((item) => (
                <button
                  key={item.symbol}
                  type="button"
                  onClick={() => speakChinese(item.ttsText)}
                  className="text-left rounded-xl border border-slate-200 dark:border-slate-800 p-3 hover:border-brand-500 hover:bg-brand-50/50 dark:hover:bg-brand-950/30 transition active:scale-95"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-base font-extrabold text-sky-700 dark:text-sky-300">{item.symbol}</span>
                    <Volume2 className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                  <div className="text-[11px] font-zh font-semibold mt-0.5">
                    {item.exampleZh} <span className="font-sans text-brand-600 dark:text-brand-400">({item.examplePinyin})</span>
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 leading-snug">{item.guideVi}</div>
                </button>
              ))}
            </div>
          </section>

          {/* Biến điệu & Quy tắc viết Pinyin */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-3.5">
              <h2 className="font-bold text-base">Quy tắc Biến điệu quan trọng</h2>
              {TONE_SANDHI_RULES.map((rule, i) => (
                <div key={i} className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3.5 space-y-2">
                  <div className="font-bold text-sm text-brand-700 dark:text-brand-300">{rule.title}</div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{rule.summary}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {rule.examples.map((ex, j) => (
                      <button
                        key={j}
                        type="button"
                        onClick={() => speakChinese(ex.zh)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs hover:border-brand-400"
                      >
                        <span className="font-zh font-bold">{ex.zh}</span>
                        <span className="text-slate-400">{ex.written} →</span>
                        <span className="font-semibold text-emerald-600 dark:text-emerald-400">{ex.spoken}</span>
                        <Volume2 className="w-3 h-3 text-brand-500" />
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </section>

            <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-3.5">
              <h2 className="font-bold text-base">Quy tắc viết Pinyin chuẩn</h2>
              {PINYIN_WRITING_RULES.map((rule, i) => (
                <div key={i} className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3.5 space-y-1">
                  <div className="font-bold text-sm text-slate-900 dark:text-white">
                    {i + 1}. {rule.title}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{rule.detail}</p>
                </div>
              ))}
            </section>
          </div>
        </div>
      )}

      {/* ==================== TAB 3: BỘ THỦ & QUY TẮC NÉT VIẾT ==================== */}
      {mainTab === 'radicals' && (
        <div className="space-y-6">
          {/* 80 Radicals Searchable */}
          <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-bold text-base">80 Bộ thủ tiếng Trung thông dụng nhất</h2>
                <p className="text-xs text-slate-500">Nắm vững 80 bộ thủ cốt lõi giúp nhớ nhanh trên 85% chữ Hán HSK 1–6</p>
              </div>
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={radicalQuery}
                  onChange={(e) => setRadicalQuery(e.target.value)}
                  placeholder="Tìm bộ thủ, Hán Việt, nghĩa, chữ ghép..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
              {filteredRadicals.map((r) => (
                <div
                  key={r.char}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 hover:border-brand-400 transition flex items-start gap-3"
                >
                  <button
                    type="button"
                    onClick={() => speakChinese(r.examples[0] || r.char)}
                    title="Nghe phát âm ví dụ"
                    className="w-12 h-12 shrink-0 rounded-xl bg-brand-50 dark:bg-brand-950/50 text-brand-700 dark:text-brand-300 font-zh text-2xl font-bold flex items-center justify-center hover:bg-brand-100 transition"
                  >
                    {r.char}
                  </button>
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-bold text-sm text-slate-900 dark:text-white">
                        {r.hanViet}{' '}
                        {r.variant && <span className="font-zh text-xs text-slate-400">({r.variant})</span>}
                      </span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500">
                        {r.strokes} nét
                      </span>
                    </div>
                    <div className="text-xs text-brand-600 dark:text-brand-400 font-medium">{r.pinyin}</div>
                    <div className="text-xs text-slate-600 dark:text-slate-300">{r.meaning}</div>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {r.examples.map((ex) => (
                        <button
                          key={ex}
                          type="button"
                          onClick={() => speakChinese(ex)}
                          className="font-zh text-xs px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 hover:bg-brand-100 dark:hover:bg-brand-900/50 transition"
                        >
                          {ex}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 8 Basic Strokes & 7 Stroke Order Rules */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-3">
              <h2 className="font-bold text-base">8 Nét cơ bản trong chữ Hán</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {BASIC_STROKES.map((st, idx) => (
                  <div key={idx} className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3 flex items-start gap-3">
                    <div className="w-10 h-10 shrink-0 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-zh text-xl font-bold flex items-center justify-center text-brand-600 dark:text-brand-400">
                      {st.symbol}
                    </div>
                    <div className="space-y-0.5">
                      <div className="font-bold text-xs">
                        {st.nameVi} — <span className="font-zh">{st.nameZh}</span> ({st.namePinyin})
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300">{st.direction}</p>
                      <p className="text-[11px] text-slate-400 font-zh">VD: {st.exampleZh}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-3">
              <h2 className="font-bold text-base">7 Quy tắc thứ tự nét viết (Bút thuận)</h2>
              <div className="space-y-2.5">
                {STROKE_ORDER_RULES.map((r) => (
                  <div key={r.order} className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3 space-y-1">
                    <div className="font-bold text-xs sm:text-sm text-brand-700 dark:text-brand-300">
                      {r.order}. {r.title}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300">{r.detail}</p>
                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {r.examples.map((ex, i) => (
                        <span
                          key={i}
                          className="font-zh text-[11px] px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                        >
                          {ex}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      )}
    </div>
  );
};
