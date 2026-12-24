import { Service } from '@angular/core';
import { signal, computed } from '@angular/core';
import { TaskItem, Priority } from '../models/task.model';
@Service()
export class TaskStore {
  // Main state
  readonly tasks = signal<TaskItem[]>([]);

  // Filter state
  readonly filter = signal<'All' | 'Active' | 'Done'>('All');

  // Derived state
  readonly filteredTasks = computed(() => {
    const currentFilter = this.filter();

    if (currentFilter === 'Active') {
      return this.tasks().filter(task => !task.isCompleted);
    }

    if (currentFilter === 'Done') {
      return this.tasks().filter(task => task.isCompleted);
    }

    return this.tasks();
  });

  readonly completedCount = computed(
    () => this.tasks().filter(task => task.isCompleted).length
  );

  addTask(title: string, priority: Priority): void {
    const newTask: TaskItem = {
      id: Date.now(),
      title,
      description: null,
      isCompleted: false,
      createdAt: new Date().toISOString(),
      priority,
    };

    this.tasks.update(tasks => [...tasks, newTask]);
  }

  toggleTask(id: number): void {
    this.tasks.update(tasks =>
      tasks.map(task =>
        task.id === id
          ? { ...task, isCompleted: !task.isCompleted }
          : task
      )
    );
  }

  deleteTask(id: number): void {
    this.tasks.update(tasks =>
      tasks.filter(task => task.id !== id)
    );
  }
}