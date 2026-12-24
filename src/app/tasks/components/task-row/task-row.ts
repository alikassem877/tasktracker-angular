import { Component, input, output } from '@angular/core';
import { TaskItem } from '../../models/task.model';

@Component({
  selector: 'app-task-row',
  imports: [],
  templateUrl: './task-row.html',
  styleUrl: './task-row.css',
})
export class TaskRow {
  readonly task = input.required<TaskItem>();

  readonly toggled = output<number>();
  readonly deleted = output<number>();

  onToggle(): void {
    this.toggled.emit(this.task().id);
  }

  onDelete(): void {
    this.deleted.emit(this.task().id);
  }
}