import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { ALL_LESSONS } from '../data/lessons';
import { LessonDetailView } from '../components/LessonDetailView';

export const LessonDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const currentIdx = ALL_LESSONS.findIndex((l) => l.id === id);
  const lesson = currentIdx >= 0 ? ALL_LESSONS[currentIdx] : null;

  if (!lesson) {
    return (
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 text-center space-y-3">
        <p className="text-slate-500">Không tìm thấy bài học này.</p>
        <Link to="/knowledge" className="inline-flex items-center gap-1.5 text-brand-600 font-semibold text-sm">
          <ArrowLeft className="w-4 h-4" /> Quay lại danh sách Giáo trình
        </Link>
      </div>
    );
  }

  const prevLesson = currentIdx > 0 ? ALL_LESSONS[currentIdx - 1] : null;
  const nextLesson = currentIdx < ALL_LESSONS.length - 1 ? ALL_LESSONS[currentIdx + 1] : null;

  return (
    <div className="space-y-4">
      {/* Top Bar with Back & Prev/Next */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => navigate('/knowledge')}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Danh sách bài học</span>
        </button>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={!prevLesson}
            onClick={() => prevLesson && navigate(`/knowledge/lesson/${prevLesson.id}`)}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold disabled:opacity-40"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Bài trước</span>
          </button>
          <button
            type="button"
            disabled={!nextLesson}
            onClick={() => nextLesson && navigate(`/knowledge/lesson/${nextLesson.id}`)}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-brand-600 text-white text-xs font-semibold disabled:opacity-40"
          >
            <span>Bài sau</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <LessonDetailView lesson={lesson} />

      {/* Bottom Prev/Next Navigation */}
      <div className="flex items-center justify-between gap-3 pt-2">
        {prevLesson ? (
          <Link
            to={`/knowledge/lesson/${prevLesson.id}`}
            className="flex-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 hover:border-brand-400 transition"
          >
            <div className="text-[11px] text-slate-400">← Bài trước</div>
            <div className="font-zh font-bold text-sm truncate">{prevLesson.titleZh}</div>
          </Link>
        ) : (
          <div className="flex-1" />
        )}
        {nextLesson ? (
          <Link
            to={`/knowledge/lesson/${nextLesson.id}`}
            className="flex-1 text-right rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 hover:border-brand-400 transition"
          >
            <div className="text-[11px] text-slate-400">Bài sau →</div>
            <div className="font-zh font-bold text-sm truncate">{nextLesson.titleZh}</div>
          </Link>
        ) : (
          <div className="flex-1" />
        )}
      </div>
    </div>
  );
};
