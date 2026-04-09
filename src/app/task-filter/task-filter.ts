import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-filter',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './task-filter.html'
})
export class TaskFilterComponent {

  @Output() filterChange = new EventEmitter<any>();

  search = '';
  status = '';
  date = '';

  applyFilters() {
    this.filterChange.emit({
      search: this.search,
      status: this.status,
      date: this.date
    });
  }
}
