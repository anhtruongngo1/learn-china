import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, FileUp, Plus, Save, Trash2 } from 'lucide-react';
import type { BookNumber, ExerciseQuestion, ExerciseSet, HskLevel, QuestionType } from '../types';
import { ALL_HSK_LEVELS, formatHskLabel } from '../data/hsk30';
import { useApp } from '../context/AppContext';

function createEmptyQuestion(): ExerciseQuestion {
  return {
    id: `q-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    type: 'multiple_choice',
    prompt: '',
    promptZh: '',
    promptPinyin: '',
    options: ['', '', '', ''],
    words: [],
    correctAnswer: '',
    acceptedAnswers: [],
    explanation: '',
    ttsText: '',
  };
}

export const CreateExercisePage: React.FC = () => {
  const { saveCustomExercise } = useApp();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [hsk, setHsk] = useState<HskLevel>(4);
  const [topic, setTopic] = useState('Tổng hợp tự biên soạn HSK 3.0');
  const [questions, setQuestions] = useState<ExerciseQuestion[]>([createEmptyQuestion()]);
  const [error, setError] = useState('');

  const updateQuestion = (idx: number, partial: Partial<ExerciseQuestion>) => {
    setQuestions((prev) => prev.map((q, i) => (i === idx ? { ...q, ...partial } : q)));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!title.trim()) {
      setError('Vui lòng nhập tên bộ bài tập.');
      return;
    }

    const cleaned: ExerciseQuestion[] = [];
    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      if (!q.prompt.trim() || !q.correctAnswer.trim()) {
        setError(`Câu ${i + 1} chưa nhập đủ Đề bài hoặc Đáp án đúng.`);
        return;
      }
      const opts = q.type === 'multiple_choice' ? (q.options || []).map((o) => o.trim()).filter(Boolean) : undefined;
      if (q.type === 'multiple_choice' && (!opts || opts.length < 2)) {
        setError(`Câu ${i + 1} (Trắc nghiệm) cần ít nhất 2 lựa chọn.`);
        return;
      }
      const words =
        q.type === 'sentence_reorder'
          ? (q.words && q.words.length >= 2 ? q.words : q.correctAnswer.split(/[/|,\s]+/).filter(Boolean))
          : undefined;

      cleaned.push({
        ...q,
        prompt: q.prompt.trim(),
        promptZh: q.promptZh?.trim() || undefined,
        promptPinyin: q.promptPinyin?.trim() || undefined,
        options: opts,
        words,
        correctAnswer: q.correctAnswer.trim(),
        acceptedAnswers: q.acceptedAnswers?.filter(Boolean),
        explanation: q.explanation.trim() || 'Đáp án đúng theo chuẩn tiếng Trung.',
        ttsText: q.ttsText?.trim() || q.promptZh?.trim() || q.correctAnswer.trim(),
      });
    }

    const mappedBook = Math.min(6, hsk) as BookNumber;
    const newSet: ExerciseSet = {
      id: `custom-ex-${Date.now()}`,
      title: title.trim(),
      description: description.trim() || `Bộ bài tập thủ công gồm ${cleaned.length} câu hỏi chuẩn ${formatHskLabel(hsk)}.`,
      book: mappedBook,
      hsk,
      hskRangeLabel: formatHskLabel(hsk),
      topic: topic.trim() || 'Tự tạo',
      questions: cleaned,
      isBuiltIn: false,
      createdAt: Date.now(),
    };

    saveCustomExercise(newSet);
    navigate(`/practice/${newSet.id}`);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            to="/exercises"
            className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold">Nhập bài tập thủ công</h1>
            <p className="text-xs text-slate-500">Hỗ trợ đủ 4 dạng câu hỏi tiếng Trung & tự đồng bộ Cloud</p>
          </div>
        </div>
      </div>

      {/* Quick Banner to File Import */}
      <div className="rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
            <FileUp className="w-5 h-5" />
          </div>
          <div>
            <div className="font-bold text-sm">Bạn đã có sẵn đề trong file Word (.docx), PDF, Ảnh hoặc TXT?</div>
            <div className="text-xs text-emerald-100">
              Dùng công cụ Import thông minh để AI tự động tách không giới hạn số câu trong vài giây!
            </div>
          </div>
        </div>
        <Link
          to="/generate?mode=import"
          className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-white text-emerald-700 font-bold text-xs sm:text-sm hover:bg-emerald-50 transition"
        >
          <FileUp className="w-4 h-4" />
          <span>Sang trang Import file ngay</span>
        </Link>
      </div>

      <form onSubmit={handleSave} className="space-y-5">
        {error && (
          <div className="rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-300 dark:border-red-800 px-4 py-3 text-xs text-red-700 dark:text-red-300">
            {error}
          </div>
        )}

        {/* Set Metadata */}
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3.5 shadow-sm">
          <h2 className="font-bold text-sm">Thông tin chung của bộ bài tập</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold mb-1">Tên bộ bài tập *</label>
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="VD: Ôn tập câu chữ 把 & Bổ ngữ kết quả"
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Cấp độ HSK 3.0 (1 → 9)</label>
              <select
                value={hsk}
                onChange={(e) => setHsk(Number(e.target.value) as HskLevel)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              >
                {ALL_HSK_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {formatHskLabel(lvl)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Chủ đề</label>
              <input
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Mô tả ngắn</label>
              <input
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Ghi chú phạm vi ôn tập..."
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
              />
            </div>
          </div>
        </div>

        {/* Questions Builder */}
        <div className="space-y-4">
          {questions.map((q, idx) => (
            <div
              key={q.id}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-sm text-brand-700 dark:text-brand-300">Câu {idx + 1}</span>
                <div className="flex items-center gap-2">
                  <select
                    value={q.type}
                    onChange={(e) => updateQuestion(idx, { type: e.target.value as QuestionType })}
                    className="px-2.5 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
                  >
                    <option value="multiple_choice">Trắc nghiệm</option>
                    <option value="fill_blank">Điền chữ Hán / Pinyin</option>
                    <option value="error_correction">Tìm & sửa lỗi sai</option>
                    <option value="sentence_reorder">Sắp xếp thành câu</option>
                  </select>
                  {questions.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setQuestions((prev) => prev.filter((_, i) => i !== idx))}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold mb-1">Yêu cầu đề bài (tiếng Việt) *</label>
                  <input
                    required
                    value={q.prompt}
                    onChange={(e) => updateQuestion(idx, { prompt: e.target.value })}
                    placeholder="VD: Chọn lượng từ đúng điền vào chỗ trống:"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Câu tiếng Trung (nếu có)</label>
                  <input
                    value={q.promptZh || ''}
                    onChange={(e) => updateQuestion(idx, { promptZh: e.target.value })}
                    placeholder="VD: 我买了两____书。"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-zh"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Pinyin (nếu có)</label>
                  <input
                    value={q.promptPinyin || ''}
                    onChange={(e) => updateQuestion(idx, { promptPinyin: e.target.value })}
                    placeholder="VD: Wǒ mǎi le liǎng ____ shū."
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                  />
                </div>
              </div>

              {q.type === 'multiple_choice' && (
                <div className="space-y-2">
                  <label className="block text-xs font-semibold">Các lựa chọn đáp án (nhập rồi chọn đáp án đúng bên dưới)</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {(q.options || ['', '', '', '']).map((opt, oIdx) => (
                      <input
                        key={oIdx}
                        value={opt}
                        onChange={(e) => {
                          const next = [...(q.options || ['', '', '', ''])];
                          next[oIdx] = e.target.value;
                          updateQuestion(idx, { options: next });
                        }}
                        placeholder={`Đáp án ${String.fromCharCode(65 + oIdx)}`}
                        className="px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-zh"
                      />
                    ))}
                  </div>
                </div>
              )}

              {q.type === 'sentence_reorder' && (
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Các mảnh từ cần sắp xếp (cách nhau bằng dấu gạch đứng <code>|</code>)
                  </label>
                  <input
                    value={(q.words || []).join(' | ')}
                    onChange={(e) =>
                      updateQuestion(idx, {
                        words: e.target.value
                          .split('|')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                    placeholder="VD: 学习汉语 | 在图书馆 | 每天 | 我们"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-zh"
                  />
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Đáp án đúng *</label>
                  <input
                    required
                    value={q.correctAnswer}
                    onChange={(e) => updateQuestion(idx, { correctAnswer: e.target.value })}
                    placeholder={q.type === 'multiple_choice' ? 'Gõ trùng khớp 1 trong các lựa chọn trên' : 'Đáp án chuẩn...'}
                    className="w-full px-3 py-2 rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50/40 dark:bg-emerald-950/20 text-sm font-zh"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Đáp án khác chấp nhận (cách nhau bằng |)</label>
                  <input
                    value={(q.acceptedAnswers || []).join(' | ')}
                    onChange={(e) =>
                      updateQuestion(idx, {
                        acceptedAnswers: e.target.value
                          .split('|')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                    placeholder="VD: běn | ben"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">Giải thích tiếng Việt</label>
                <input
                  value={q.explanation}
                  onChange={(e) => updateQuestion(idx, { explanation: e.target.value })}
                  placeholder="Giải thích lý do đáp án đúng..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setQuestions((prev) => [...prev, createEmptyQuestion()])}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-dashed border-brand-400 text-brand-700 dark:text-brand-300 bg-brand-50/50 dark:bg-brand-950/30 font-semibold text-sm hover:bg-brand-100/70 transition"
          >
            <Plus className="w-4 h-4" />
            <span>Thêm câu hỏi mới ({questions.length})</span>
          </button>

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm shadow-sm transition"
          >
            <Save className="w-4 h-4" />
            <span>Lưu & Vào làm bài</span>
          </button>
        </div>
      </form>
    </div>
  );
};
