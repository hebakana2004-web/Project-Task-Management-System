// Represents a task returned from the backend API
export interface Task {
  id: number;
  title: string;
  description: string;
  status: string;
  priority: string;
  createdDate: string;
  projectId: number;
  assignedUserId: number;
}