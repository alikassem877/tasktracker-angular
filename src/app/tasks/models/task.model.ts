export type Priority = 'Low' | 'Medium' | 'High';

export interface TaskItem {
  id: number;
  title: string;
  description: string | null;
  isCompleted: boolean;
  createdAt: string;
  priority?: Priority;
}
