
export interface Task {
  id: string;
  title: string;
  dueDate: string;
  priority: 'Low' | 'Medium' | 'High';
  completed: boolean;
  category: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  summary?: string;
  date: string;
  tags: string[];
}

export interface Flashcard {
  id: string;
  question: string;
  answer: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export type View = 'dashboard' | 'notes' | 'tasks' | 'flashcards' | 'ai-tutor' | 'activities' | 'directory' | 'notice-board';

export interface Announcement {
  id: string;
  title: string;
  date: string;
  category: string;
  content?: string;
}

export interface Activity {
  id: string;
  title: string;
  time: string;
  location: string;
  date?: string;
  description?: string;
}

export interface ProgramActivity {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  category: string;
  organizer: string;
  image?: string;
}

export interface ImportantDate {
  id: string;
  label: string;
  date: string;
}

export interface QuickLink {
  id: string;
  title: string;
  description: string;
  link: string;
  external: boolean;
  icon: any;
  color: string;
}

export interface AcademicLink {
  name: string;
  description: string;
  href: string;
  external?: boolean;
  icon: any;
}

export interface AcademicData {
  ccms: {
    title: string;
    description: string;
    url: string;
    tags: string[];
  };
  schedule: {
    schedulePdfUrl?: string;
    scheduleImageUrl?: string;
    updatedAt?: string;
  };
  extraLinks: AcademicLink[];
}
