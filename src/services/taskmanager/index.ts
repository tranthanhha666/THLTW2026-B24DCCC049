import { Task, TaskStats } from '@/models/taskmanager';

const STORAGE_KEY = 'taskmanager_tasks';

class TaskManagerService {
  getAllTasks(): Task[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error reading tasks from localStorage:', error);
      return [];
    }
  }

  saveTasks(tasks: Task[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error('Error saving tasks to localStorage:', error);
    }
  }

  addTask(task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Task {
    const newTask: Task = {
      ...task,
      id: this.generateId(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const tasks = this.getAllTasks();
    tasks.push(newTask);
    this.saveTasks(tasks);
    return newTask;
  }

  updateTask(id: string, updates: Partial<Task>): Task | null {
    const tasks = this.getAllTasks();
    const index = tasks.findIndex(t => t.id === id);
    if (index === -1) return null;

    tasks[index] = {
      ...tasks[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    this.saveTasks(tasks);
    return tasks[index];
  }

  deleteTask(id: string): boolean {
    const tasks = this.getAllTasks();
    const index = tasks.findIndex(t => t.id === id);
    if (index === -1) return false;

    tasks.splice(index, 1);
    this.saveTasks(tasks);
    return true;
  }

  getTaskById(id: string): Task | null {
    const tasks = this.getAllTasks();
    return tasks.find(t => t.id === id) || null;
  }

  getTasksByStatus(status: Task['status']): Task[] {
    return this.getAllTasks().filter(t => t.status === status);
  }

  getTaskStats(): TaskStats {
    const tasks = this.getAllTasks();
    const now = new Date();
    
    return {
      total: tasks.length,
      completed: tasks.filter(t => t.status === 'done').length,
      overdue: tasks.filter(
        t => t.status !== 'done' && t.deadline && new Date(t.deadline) < now
      ).length,
      inProgress: tasks.filter(t => t.status === 'inProgress').length,
    };
  }

  updateTaskStatus(id: string, status: Task['status']): Task | null {
    const task = this.getTaskById(id);
    if (!task) return null;

    const updates: Partial<Task> = { status };
    
    if (status === 'done' && !task.completedAt) {
      updates.completedAt = new Date().toISOString();
    }
    
    if (status !== 'done' && task.completedAt) {
      updates.completedAt = undefined;
    }

    return this.updateTask(id, updates);
  }

  searchTasks(keyword: string): Task[] {
    const lowerKeyword = keyword.toLowerCase();
    return this.getAllTasks().filter(
      t =>
        t.title.toLowerCase().includes(lowerKeyword) ||
        t.description.toLowerCase().includes(lowerKeyword)
    );
  }

  filterByPriority(priority: Task['priority']): Task[] {
    return this.getAllTasks().filter(t => t.priority === priority);
  }

  getOverdueTasks(): Task[] {
    const now = new Date();
    return this.getAllTasks().filter(
      t => t.status !== 'done' && t.deadline && new Date(t.deadline) < now
    );
  }

  private generateId(): string {
    return `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  clearAllTasks(): void {
    localStorage.removeItem(STORAGE_KEY);
  }
}

export default new TaskManagerService();
