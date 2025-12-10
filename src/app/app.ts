import { Component, inject, signal } from '@angular/core';
import { TodoService } from './todo/services/todo';
import { FormsModule } from '@angular/forms';
import { Header } from './todo/components/header/header/header';
import { TodoAdd } from './todo/components/todo-add/todo-add/todo-add';
import { TodoFilter } from './todo/components/todo-filter/todo-filter/todo-filter';
import { TodoStats } from './todo/components/todo-stats/todo-stats/todo-stats';
import { TodoList } from './todo/components/todo-list/todo-list/todo-list';
@Component({
  selector: 'app-root',
  imports: [FormsModule, Header,TodoAdd,TodoFilter, TodoStats, TodoList],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal("Mo's ToDos");

}

