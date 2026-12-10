import React, { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { speakChinese } from '../services/tts';
import type { TtsRate } from '../types';

interface TtsButtonProps {
  text: string;
  rate?: TtsRate;
  label?: string;
  size?: 'sm' | 'md';
  variant?: 'subtle' | 'solid' | 'ghost';
  className?: string;
  title?: string;
}

export const TtsButton: React.FC<TtsButtonProps> = ({
  text,
  rate,
  label,
  size = 'sm',
  variant = 'subtle',
  className = '',
  title,
}) => {
  const [speaking, setSpeaking] = useState(false);

  const handleSpeak = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSpeaking(true);
    speakChinese(text, rate, () => setSpeaking(false));
  };

  const sizeClass = size === 'sm' ? 'px-2 py-1 text-xs gap-1' : 'px-3 py-1.5 text-sm gap-1.5';
  const variantClass =
    variant === 'solid'
      ? 'bg-brand-600 text-white hover:bg-brand-700'
      : variant === 'ghost'
        ? 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
        : 'bg-brand-50 text-brand-700 hover:bg-brand-100 dark:bg-brand-950/50 dark:text-brand-300 dark:hover:bg-brand-900/60';

  return (
    <button
      type="button"
      onClick={handleSpeak}
      title={title || (rate === 0.75 ? 'Nghe chậm 0.75x (zh-CN)' : 'Nghe phát âm tiếng Trung (zh-CN)')}
      className={`inline-flex items-center justify-center rounded-lg font-medium transition active:scale-95 ${sizeClass} ${variantClass} ${
        speaking ? 'ring-2 ring-brand-400 animate-pulse' : ''
      } ${className}`}
    >
      <Volume2 className={size === 'sm' ? 'w-3.5 h-3.5 shrink-0' : 'w-4 h-4 shrink-0'} />
      {label && <span>{label}</span>}
    </button>
  );
};
