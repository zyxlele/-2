/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Task {
  id: string;
  category: 'reading' | 'listening' | 'writing' | 'speaking' | 'review' | 'mock';
  title: string;
  details?: string;
  focus?: string;
  completed: boolean;
  score?: number; // E.g., number of correct answers (out of 40) or scale score (1-9)
}

export interface DayPlan {
  dateString: string; // e.g. "5月26日"
  dayOfWeek: string; // e.g. "周二"
  isMockDay: boolean;
  tasks: Task[];
  reviewPoints?: string[]; // Custom review items
  notes?: string; // Daily study notes
}

export interface ParaphraseItem {
  id: string;
  date: string;
  original: string; // Original expression
  paraphrase: string; // Paraphrased / High-score expression
  category: 'reading' | 'listening' | 'writing' | 'speaking' | 'general';
  source?: string; // e.g. "C12-Test5-Passage1"
}

export interface MockExamRecord {
  id: string;
  date: string;
  title: string; // e.g. "Cambridge 19 Test 1"
  listening: number; // 0-9
  reading: number; // 0-9
  writing: number; // 0-9
  speaking: number; // 0-9
  overall: number; // calculated rounded overall score
  notes?: string;
}

export interface EssayDraft {
  id: string;
  taskTitle: string; // e.g. "C12-Test7-Task2"
  draftText: string;
  wordCount: number;
  lastEdited: string;
}
