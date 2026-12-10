import type { LessonItem } from '../types';
import { LESSONS_BOOKS_1_TO_3 } from './lessonsBooks1to3';
import { LESSONS_BOOKS_4_TO_6 } from './lessonsBooks4to6';
export { BOOK_META } from './hsk30';

export const ALL_LESSONS: LessonItem[] = [
  ...LESSONS_BOOKS_1_TO_3,
  ...LESSONS_BOOKS_4_TO_6,
];

export function getLessonById(id: string): LessonItem | undefined {
  return ALL_LESSONS.find((l) => l.id === id);
}
