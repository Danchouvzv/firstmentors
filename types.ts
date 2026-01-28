export type ViewState = 'landing' | 'dashboard' | 'courses' | 'resources' | 'support' | 'course-detail' | 'profile' | 'vault';

export type Language = 'en' | 'ru' | 'kz';

export interface User {
  name: string;
  role: 'Mentor' | 'Admin';
  teamNumber: string;
  school: string;
  region: string;
  progress: number;
  level: number;
  xp: number;
  nextLevelXp: number;
  bio: string;
  joinedDate: string;
  attributes: {
    hardware: number;
    software: number;
    management: number;
    strategy: number;
  };
  badges: Array<{ id: string; name: string; icon: string; date: string }>;
  recentActivity: Array<{ id: string; action: string; target: string; date: string; type: 'success' | 'info' | 'warning' }>;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  thumbnail: string;
  progress: number; // 0-100
  lessonsCount: number;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  type: 'video' | 'article' | 'quiz';
  completed: boolean;
}

export interface Resource {
  id: string;
  title: string;
  category: 'Code' | 'Docs' | 'Hardware' | '3D Models' | 'Critical';
  description: string;
  downloadUrl: string;
  language?: 'Java' | 'Blocks' | 'N/A';
  type?: string;
  size?: string;
  version?: string;
  author?: string;
  downloads?: string;
  pinned?: boolean;
}

export interface Ticket {
  id: string;
  subject: string;
  status: 'Open' | 'In Progress' | 'Resolved';
  date: string;
}