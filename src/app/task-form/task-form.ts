import { Component, Input, Output, EventEmitter, OnChanges } from '@angular/core';
import { Task } from '../task/task';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './task-form.html'
})
export class TaskFormComponent implements OnChanges {

  @Input() task: Task | null = null;
  @Output() save = new EventEmitter<Task>();

  formData: Task = {
    id: 0,
    title: '',
    description: '',
    updatedTime: '',
    status: 'Start'
  };

  ngOnChanges() {
    if (this.task) {
      this.formData = { ...this.task };
    }
  }

  submit() {
    if (!this.formData.title) return;

    this.formData.id = this.formData.id || Date.now();
    this.formData.updatedTime = new Date().toLocaleString();

    this.save.emit(this.formData);

    this.reset();
  }

  reset() {
    this.formData = {
      id: 0,
      title: '',
      description: '',
      updatedTime: '',
      status: 'Start'
    };
  }
}