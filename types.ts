export enum AppMode {
  SOLO = 'SOLO',
  COUPLE = 'COUPLE',
}

export interface DayContent {
  dayNumber: number;
  title: string;
  verse: string;
  verseReference: string;
  devotional: string;
  challenge: string;
}

export interface JournalEntry {
  action: string; // "O que fiz hoje"
  feeling: string; // "O que senti / aprendi hoje"
  aiResponse?: string;
  completedAt: string; // ISO Date string
}

export interface UserData {
  name: string;
  mode: AppMode | null;
  currentDay: number; // 1 to 40
  completedDays: number[]; // Array of day numbers completed
  journal: Record<number, JournalEntry>; // Map day number to entry
  hasAcceptedDisclaimer: boolean;
}

export interface AIResponseData {
  validation: string;
  biblicalConnection: string;
  practicalStep: string;
  spiritualDirection: string;
}