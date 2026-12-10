import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  ClipboardList,
  FileUp,
  Play,
  Plus,
  Sparkles,
  Trash2,
  Trophy,
} from 'lucide-react';
import { BUILTIN_EXERCISES } from '../data/exercises';
import { HSK30_GROUPS, formatHskLabel, getHskGroupKey } from '../data/hsk30';
import { useApp } from '../context/AppContext';

export const ExercisesPage: React.FC = () => {
  const { userData, deleteCustomExercise } = useApp();
  const [filterHskGroup, setFilterHskGroup] = useState<'all' | '1' | '2' | '3' | '4' | '5' | '6' | '7-9'>('all');
  const [sourceFilter, setSourceFilter] = useState<'all' | 'builtin' | 'custom'>('all');

  const allSets = useMemo(
    () => [...userData.customExercises, ...BUILTIN_EXERCISES],
    [userData.customExercises]
  );

  const filtered = useMemo(() => {
    return allSets.filter((set) => {
      if (sourceFilter === 'builtin' && !set.isBuiltIn) return false;
      if (sourceFilter === 'custom' && set.isBuiltIn) return false;
      if (filterHskGroup !== 'all') {
        const key = set.hsk ? getHskGroupKey(set.hsk) : '1';
        if (key !== filterHskGroup) return false;
      }
      return true;
    });
  }, [allSets, filterHskGroup, sourceFilter]);

  const bestScoreByExercise = useMemo(() => {
    const map = new Map<string, number>();
    userData.practiceHistory.forEach((rec) => {
      const prev = map.get(rec.exerciseId) ?? -1;
      if (rec.percentage > prev) map.set(rec.exerciseId, rec.percentage);
    });
    return map;
  }, [userData.practiceHistory]);

  return (
    <div className="space-y-5">
      {/* Header & Quick Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Kho Bài Tập Chuẩn HSK 3.0 (1 → 9)</h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Mỗi bộ đề 32–35 câu vừa sức, ưu tiên chuyên sâu HSK 1–4, đủ 4 dạng: Trắc nghiệm, Điền từ, Sửa lỗi sai & Sắp xếp câu
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/generate?mode=import"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold shadow-sm transition"
          >
            <FileUp className="w-4 h-4" />
            <span>Import file đề</span>
          </Link>
          <Link
            to="/generate"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold shadow-sm transition"
          >
            <Sparkles className="w-4 h-4" />
            <span>Tạo bằng AI</span>
          </Link>
          <Link
            to="/create"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition"
          >
            <Plus className="w-4 h-4 text-brand-600" />
            <span>Tạo thủ công</span>
          </Link>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setFilterHskGroup('all')}
            className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
              filterHskGroup === 'all'
                ? 'bg-brand-600 text-white border-brand-600'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
            }`}
          >
            Tất cả HSK 1–9 ({allSets.length})
          </button>
          {HSK30_GROUPS.map((g) => (
            <button
              key={g.key}
              type="button"
              onClick={() => setFilterHskGroup(g.key)}
              className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                filterHskGroup === g.key
                  ? 'bg-brand-600 text-white border-brand-600'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-brand-300'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>

        <div className="inline-flex p-0.5 rounded-xl bg-slate-200/70 dark:bg-slate-800 text-xs">
          {[
            { id: 'all', label: 'Tất cả' },
            { id: 'builtin', label: 'Đề chuẩn 3.0' },
            { id: 'custom', label: `Tự tạo / AI (${userData.customExercises.length})` },
          ].map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSourceFilter(s.id as typeof sourceFilter)}
              className={`px-3 py-1.5 rounded-lg font-semibold transition ${
                sourceFilter === s.id
                  ? 'bg-white dark:bg-slate-900 text-brand-700 dark:text-brand-300 shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Exercise Cards */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center text-sm text-slate-500">
          Chưa có bộ bài tập nào khớp bộ lọc này.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((set) => {
            const best = bestScoreByExercise.get(set.id);
            const typesCount = new Set(set.questions.map((q) => q.type)).size;

            return (
              <div
                key={set.id}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-sm flex flex-col justify-between gap-4 hover:border-brand-300 dark:hover:border-brand-700 transition"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {set.hsk && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                          {set.hskRangeLabel || formatHskLabel(set.hsk)}
                        </span>
                      )}
                      {set.book && (
                        <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300">
                          Q{set.book}
                        </span>
                      )}
                      {!set.isBuiltIn && (
                        <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-100 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                          Tự tạo / AI
                        </span>
                      )}
                    </div>

                    {!set.isBuiltIn && (
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm(`Xóa bộ bài tập "${set.title}"?`)) {
                            deleteCustomExercise(set.id);
                          }
                        }}
                        title="Xóa bộ bài tập"
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <h3 className="font-bold text-base text-slate-900 dark:text-white leading-snug">
                    {set.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">
                    {set.description}
                  </p>
                </div>

                <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <ClipboardList className="w-3.5 h-3.5 text-brand-500" />
                      <b>{set.questions.length}</b> câu ({typesCount} dạng)
                    </span>
                    {best !== undefined ? (
                      <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold">
                        <Trophy className="w-3.5 h-3.5" /> Cao nhất: {best}%
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-slate-400">
                        <BookOpen className="w-3.5 h-3.5" /> Chưa làm
                      </span>
                    )}
                  </div>

                  <Link
                    to={`/practice/${set.id}`}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm transition active:scale-[0.99]"
                  >
                    <Play className="w-4 h-4" />
                    <span>Vào làm bài ngay</span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
