export interface Task {
  id: string;
  projectId: string;
  title: string;
  status: 'todo' | 'in-progress' | 'completed';
  dueDate?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  subAppUrl?: string; // The AI Studio link
  tasks: Task[];
  status: 'active' | 'on-hold' | 'completed';
  color: string; // Neon accent color
}

export interface SubApp {
  id: string;
  name: string;
  url: string;
  category: string;
}
