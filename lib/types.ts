// Shared type definitions for lesson content.
export type LessonItem = {
  id: number;
  targetSentence: string;
  options: string[];
  correctOption: string;
  mood: "normal" | "curious" | "unsettling";
};

export type LessonData = {
  id: string;
  title: string;
  language: string;
  items: LessonItem[];
};
