import { Component, inject } from '@angular/core';
import { TaskForm } from './tasks/components/task-form/task-form';
import { TaskList } from './tasks/components/task-list/task-list';
import { TaskStore } from './tasks/services/task-store';
import { Priority } from './tasks/models/task.model';

@Component({
  selector: 'app-root',
  imports: [TaskForm, TaskList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly store = inject(TaskStore);

  addTask(task: { title: string; priority: Priority }): void {
    this.store.addTask(task.title, task.priority);
  }

  setFilter(filter: 'All' | 'Active' | 'Done'): void {
    this.store.filter.set(filter);
  }
}