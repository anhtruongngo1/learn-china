import type { ExerciseSet } from '../types';
import { BUILTIN_EXERCISES_1_TO_3 } from './exercisesBooks1to3';
import { BUILTIN_EXERCISES_4_TO_6 } from './exercisesBooks4to6';
import { EXTRA_HSK4_EXERCISE } from './exercisesHsk4Extra';

export const BUILTIN_EXERCISES: ExerciseSet[] = [
  ...BUILTIN_EXERCISES_1_TO_3,
  BUILTIN_EXERCISES_4_TO_6[0],
  EXTRA_HSK4_EXERCISE,
  ...BUILTIN_EXERCISES_4_TO_6.slice(1),
];
