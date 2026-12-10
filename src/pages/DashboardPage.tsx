import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  Flame,
  History,
  Languages,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ALL_LESSONS } from '../data/lessons';
import { HSK30_GROUPS } from '../data/hsk30';
import { BUILTIN_EXERCISES } from '../data/exercises';

export const DashboardPage: React.FC = () => {
  const {
    baseVocab,
    allVocab,
    userData,
    masteredSet,
    completedLessonSet,
    completedDailyDaySet,
  } = useApp();

  const totalDays = Math.max(1, Math.ceil(baseVocab.length / 30));
  const nextDailyDay = useMemo(() => {
    for (let d = 1; d <= totalDays; d++) {
      if (!completedDailyDaySet.has(d)) return d;
    }
    return totalDays;
  }, [totalDays, completedDailyDaySet]);

  // Tìm ngày bắt đầu của HSK 4 để người đang ở HSK 3 nhảy nhanh chỉ bằng 1 chạm
  const hsk4StartDay = useMemo(() => {
    const idx = baseVocab.findIndex((w) => w.hsk === 4);
    return idx >= 0 ? Math.floor(idx / 30) + 1 : 1;
  }, [baseVocab]);

  const totalExercises = BUILTIN_EXERCISES.length + userData.customExercises.length;
  const avgScore = useMemo(() => {
    if (!userData.practiceHistory.length) return 0;
    const sum = userData.practiceHistory.reduce((acc, r) => acc + r.percentage, 0);
    return Math.round(sum / userData.practiceHistory.length);
  }, [userData.practiceHistory]);

  const hskGroupStats = useMemo(() => {
    return HSK30_GROUPS.map((group) => {
      const levelSet = new Set(group.levels);
      const words = allVocab.filter((w) => levelSet.has(w.hsk));
      const mastered = words.filter((w) => masteredSet.has(w.id)).length;
      const lessons = ALL_LESSONS.filter((l) => levelSet.has(l.hsk));
      const doneLessons = lessons.filter((l) => completedLessonSet.has(l.id)).length;
      return {
        group,
        totalWords: words.length,
        masteredWords: mastered,
        wordPct: words.length ? Math.round((mastered / words.length) * 100) : 0,
        totalLessons: lessons.length,
        doneLessons,
      };
    });
  }, [allVocab, masteredSet, completedLessonSet]);

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="rounded-3xl bg-gradient-to-br from-brand-700 via-brand-600 to-rose-700 text-white p-6 sm:p-8 shadow-lg relative overflow-hidden">
        <div className="absolute -right-8 -top-10 font-zh text-[160px] font-bold text-white/10 select-none pointer-events-none leading-none">
          汉
        </div>
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur text-xs font-semibold">
            <Flame className="w-3.5 h-3.5 text-amber-300" />
            <span>ChinaMaster AL · 中文大师 • Chuẩn HSK 3.0 (3 Bậc / 9 Cấp: HSK 1 → HSK 9)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Chinh phục Tiếng Trung theo chuẩn HSK 3.0 (1 → 9)
          </h1>
          <p className="text-sm sm:text-base text-brand-100 leading-relaxed">
            Kho <b>{allVocab.length.toLocaleString('vi-VN')} từ vựng offline</b> (hoàn thiện đầy đủ <b>100% HSK 1 → HSK 4</b> với 3.300+ từ chuẩn 3.0, kèm khung mở rộng HSK 5 → HSK 9), chia lộ trình <b>30 từ/ngày</b>, ngữ pháp chuyên sâu và bài tập có AI giải thích.
          </p>

          {/* Quick Shortcuts */}
          <div className="pt-2 flex flex-wrap gap-2.5">
            <Link
              to={`/vocabulary?tab=daily&day=${nextDailyDay}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-brand-700 font-bold text-sm shadow hover:bg-brand-50 transition active:scale-95"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Học 30 từ hôm nay (Ngày {nextDailyDay})</span>
            </Link>
            <Link
              to={`/vocabulary?tab=daily&day=${hsk4StartDay}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-bold text-sm transition"
            >
              <Languages className="w-4 h-4" />
              <span>Lên HSK 4 ngay (Ngày {hsk4StartDay})</span>
            </Link>
            <Link
              to="/vocabulary?tab=review"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm backdrop-blur transition"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Dò lại ngày đã học</span>
            </Link>
            <Link
              to="/knowledge"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm backdrop-blur transition"
            >
              <BookOpen className="w-4 h-4" />
              <span>Bài học & Ngữ pháp 3.0</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Key Stats Grid */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-semibold">
            <span>Bài học HSK 3.0</span>
            <BookOpen className="w-4 h-4 text-brand-600 dark:text-brand-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {completedLessonSet.size}
            </span>
            <span className="text-xs text-slate-400">/ {ALL_LESSONS.length} bài</span>
          </div>
          <div className="mt-2.5 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-brand-600 rounded-full transition-all"
              style={{ width: `${ALL_LESSONS.length ? (completedLessonSet.size / ALL_LESSONS.length) * 100 : 0}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-semibold">
            <span>Từ vựng đã thuộc</span>
            <Languages className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {masteredSet.size.toLocaleString('vi-VN')}
            </span>
            <span className="text-xs text-slate-400">/ {allVocab.length.toLocaleString('vi-VN')}</span>
          </div>
          <div className="mt-2.5 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all"
              style={{ width: `${allVocab.length ? (masteredSet.size / allVocab.length) * 100 : 0}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-semibold">
            <span>Lộ trình 30 từ/ngày</span>
            <CalendarCheck className="w-4 h-4 text-sky-600 dark:text-sky-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {completedDailyDaySet.size}
            </span>
            <span className="text-xs text-slate-400">/ {totalDays} ngày</span>
          </div>
          <div className="mt-2.5 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-sky-500 rounded-full transition-all"
              style={{ width: `${(completedDailyDaySet.size / totalDays) * 100}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-semibold">
            <span>Kho bài tập & Điểm TB</span>
            <Award className="w-4 h-4 text-amber-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {userData.practiceHistory.length ? `${avgScore}%` : '—'}
            </span>
            <span className="text-xs text-slate-400">{totalExercises} bộ đề</span>
          </div>
          <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
            {userData.practiceHistory.length} lượt làm bài đã lưu
          </p>
        </div>
      </section>

      {/* Progress by HSK 3.0 (1 -> 9) & Recent Practice */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* HSK 3.0 9-Level Overview */}
        <section className="lg:col-span-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-bold text-base">Lộ trình chuẩn HSK 3.0 (3 Bậc • HSK 1 → HSK 9)</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Ưu tiên hoàn thiện 100% chuẩn từ vựng & ngữ pháp HSK 1–4, sẵn sàng mở rộng HSK 5–9
              </p>
            </div>
            <Link
              to="/vocabulary"
              className="shrink-0 text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline inline-flex items-center gap-1"
            >
              Mở kho từ <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {hskGroupStats.map(({ group, totalWords, masteredWords, wordPct, totalLessons, doneLessons }) => (
              <Link
                key={group.key}
                to={`/vocabulary?hsk=${group.key}`}
                className={`group rounded-xl border p-3.5 transition ${
                  group.priority
                    ? 'border-slate-200 dark:border-slate-800 hover:border-brand-400 dark:hover:border-brand-700 hover:bg-slate-50/70 dark:hover:bg-slate-800/40'
                    : 'border-dashed border-slate-200 dark:border-slate-800 hover:border-indigo-400 bg-slate-50/40 dark:bg-slate-900/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-1 rounded-lg font-bold text-xs ${
                        group.tier === 'elementary'
                          ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : group.tier === 'intermediate'
                            ? 'bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300'
                            : 'bg-violet-50 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300'
                      }`}
                    >
                      {group.label}
                    </span>
                    <div>
                      <div className="font-bold text-xs sm:text-sm group-hover:text-brand-600 dark:group-hover:text-brand-400 transition flex items-center gap-1.5">
                        <span className="font-zh">{group.zhLabel}</span>
                        <span className="text-[10px] font-medium text-slate-400">• {group.tierLabel}</span>
                      </div>
                      <div className="text-[10px] text-slate-500">
                        {group.priority ? '✓ Đầy đủ chuẩn HSK 3.0' : 'Nền tảng mở rộng sau'}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">{wordPct}%</span>
                </div>

                <div className="mt-2.5 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full bg-brand-600 rounded-full transition-all" style={{ width: `${wordPct}%` }} />
                </div>

                <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                  <span>
                    Từ vựng: <b>{masteredWords}</b>/{totalWords}
                  </span>
                  <span>
                    Bài học: <b>{doneLessons}</b>/{totalLessons}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Recent Practice History */}
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-base inline-flex items-center gap-2">
                <History className="w-4 h-4 text-brand-600 dark:text-brand-400" />
                <span>Lịch sử luyện tập gần đây</span>
              </h2>
            </div>

            {userData.practiceHistory.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 dark:border-slate-800 p-5 text-center space-y-2.5">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Bạn đang ở trình độ HSK 3? Hãy thử sức ngay với bộ đề ôn chắc HSK 3 hoặc bứt phá HSK 4 (chuẩn 3.0)!
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <Link
                    to="/practice/ex-book3"
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold hover:bg-slate-200"
                  >
                    Đề HSK 3 (35 câu)
                  </Link>
                  <Link
                    to="/practice/ex-hsk4-2"
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-brand-600 text-white text-xs font-bold hover:bg-brand-700"
                  >
                    Đề HSK 4 (35 câu) <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ) : (
              <div className="space-y-2.5">
                {userData.practiceHistory.slice(0, 6).map((rec) => (
                  <Link
                    key={rec.id}
                    to={`/practice/${rec.exerciseId}`}
                    className="block rounded-xl border border-slate-200/80 dark:border-slate-800 p-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-xs line-clamp-1">{rec.exerciseTitle}</span>
                      <span
                        className={`shrink-0 px-2 py-0.5 rounded-full text-[11px] font-bold ${
                          rec.percentage >= 80
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                            : rec.percentage >= 50
                              ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                              : 'bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300'
                        }`}
                      >
                        {rec.score}/{rec.total} ({rec.percentage}%)
                      </span>
                    </div>
                    <div className="mt-1 text-[11px] text-slate-400">
                      {new Date(rec.completedAt).toLocaleString('vi-VN')}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Link
              to="/exercises"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 px-3.5 py-2.5 flex items-center justify-between text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition"
            >
              <span className="inline-flex items-center gap-2">
                <ClipboardList className="w-4 h-4 text-brand-600" />
                Xem tất cả {totalExercises} bộ bài tập HSK 1–9
              </span>
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </Link>
            <Link
              to="/generate"
              className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white p-3.5 flex items-center justify-between gap-2 hover:opacity-95 transition"
            >
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-5 h-5 shrink-0" />
                <div>
                  <div className="font-bold text-xs">Tạo bài tập AI & Import file</div>
                  <div className="text-[11px] text-indigo-100">Hỗ trợ đủ 9 cấp HSK 3.0 (.docx, .pdf, ảnh)</div>
                </div>
              </div>
              <CheckCircle2 className="w-4 h-4 shrink-0 opacity-80" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};
