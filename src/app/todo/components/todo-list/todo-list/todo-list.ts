import { Component, inject } from '@angular/core';
import { TodoStats } from '../../todo-stats/todo-stats/todo-stats';
import { TodoService } from '../../../services/todo';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-todo-list',
  imports: [FormsModule,TodoStats],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.scss',
})
export class TodoList {
  private readonly todoService=inject(TodoService);
  todos= this.todoService.filteredTodos;

  protected readonly stats =this.todoService.stats;
  renameTodo(id:string,title:string){
    this.todoService.renameTodo(id,title)
  }
  toggleTodo(id:string){
    this.todoService.toggleTodo(id)
  }
  
  
  removeTodo(id: string) {
    this.todoService.removeTodo(id);
  }
  startTaskTimer(todo: any){
    this.todoService.startTaskTimer( todo)
  }
  stopTaskTimer(todo:any){
    this.todoService.stopTaskTimer(todo)
  }
  formatTime(seconds?:number):string{
    return this.todoService.formatTime(seconds)
  }
}
