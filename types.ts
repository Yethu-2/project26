
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  bio?: string;
  favorites: {
    posts: string[];
    podcasts: string[];
  };
}

export interface Notification {
  id: string;
  type: 'reply' | 'like';
  message: string;
  date: string;
  isRead: boolean;
  link?: {
    view: ViewType;
    id: string;
  };
}

export interface Post {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  category: string;
  readTime: string;
  coverImage: string;
  likes: number;
}

export interface TranscriptLine {
  time: number;
  text: string;
}

export interface Podcast {
  id: string;
  title: string;
  description: string;
  date: string;
  duration: string;
  audioUrl: string;
  thumbnail: string;
  epNumber: number;
  series: string;
  season: number;
  transcript?: TranscriptLine[];
}

export interface Comment {
  id: string;
  author: string;
  content: string;
  date: string;
  replies: Comment[];
  likes: number;
  parentId?: string;
}

export interface InteractionState {
  likes: number;
  comments: Comment[];
}

export interface AudioState {
  currentEpisode: Podcast | null;
  isPlaying: boolean;
  progress: number;
  duration: number;
}

export type ViewType = 'home' | 'blog' | 'podcasts' | 'article' | 'about' | 'login' | 'register' | 'dashboard' | 'settings';

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
