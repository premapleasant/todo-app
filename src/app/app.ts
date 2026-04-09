import { Component, OnInit } from '@angular/core';
import { Task } from './task/task';
import { TaskFilterComponent } from './task-filter/task-filter';
import { TaskFormComponent } from './task-form/task-form';
import { TaskListComponent } from './task-list/task-list';
import { FormsModule } from '@angular/forms';
import { TaskService } from './services/task';

@Component({
  selector: 'app-root',
   standalone: true,
  imports:[FormsModule, TaskFilterComponent, TaskFormComponent, TaskListComponent],
  templateUrl: './app.html'
})

export class AppComponent implements OnInit {

  tasks: Task[] = [];
  searchText = '';
  filterStatus = '';
  filterDate = '';

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.loadTasks();

  }

  loadTasks() {
    this.taskService.getTasks().subscribe(data => {
      this.tasks = data;
    });
  }

  saveTask(task: Task) {
    if (this.tasks.find(t => t.id === task.id)) {
      this.taskService.updateTask(task).subscribe(() => {
        this.loadTasks();
      });
    } else {
      this.taskService.addTask(task).subscribe(() => {
        this.loadTasks();
      });
    }
  }

  deleteTask(id: number) {
    this.taskService.deleteTask(id).subscribe(() => {
      this.loadTasks();
    });
  }

  selectedTask: Task | null = null;
  editTask(task: Task) {
  this.selectedTask = { ...task };
}

  setFilters(filters: any) {
  this.searchText = filters.search;
  this.filterStatus = filters.status;
  this.filterDate = filters.date;
}

  getFilteredTasks() {
  return this.tasks.filter(task => {

    const matchSearch =
      this.searchText
        ? task.title.toLowerCase().includes(this.searchText.toLowerCase())
        : true;

    const matchStatus =
      this.filterStatus ? task.status === this.filterStatus : true;

    const matchDate =
      this.filterDate
        ? task.updatedTime.includes(this.filterDate)
        : true;
    
    console.log( matchSearch && matchStatus && matchDate);
  });
}
}
