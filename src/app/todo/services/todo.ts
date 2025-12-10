import { computed, Injectable, signal ,effect} from '@angular/core';
import { Todo } from '../model/todo.model';

type Filter = 'all' | 'active' | 'completed';

const   TODO_KEY = 'todos';

export interface Stats {
  total: number;
  active: number;
  completed: number;
}

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private readonly todos = signal<Todo[]>(this.load());
  readonly filter = signal<Filter>('all');
  readonly filteredTodos = computed(() => {
    const f = this.filter();
    const items= this.todos();
    if (f === 'active') return items.filter(item => !item.completed);
    if (f === 'completed') return items.filter(item => item.completed);
    return items;
});
  readonly stats = computed(() => {
    const items = this.todos();
    return {
      total: items.length,
      active: items.filter(item => !item.completed).length,
      completed: items.filter(item => item.completed).length,
    };
  });
  constructor(){
    effect(() => {
      localStorage.setItem(TODO_KEY,JSON.stringify(this.todos()));
    });
  }
  addTodo(title: string) {
    if (title==='')return;
    this.todos.update(items => [
      ...items, 
      { id: crypto.randomUUID(), title, completed: false, createdAt: new Date() }
    ]);
    console.log(this.todos());
  }
  removeTodo(id: string) {
    this.todos.update(items => items.filter(item => item.id !== id));
  }
  toggleTodo(id: string) {
    this.todos.update((items) => 
      items.map((item) => item.id === id ? { ...item, completed: !item.completed } : item)
    );
  }
  renameTodo(id:string,title:string){
    this.todos.update((items)=>
      items.map((item)=> item.id===id?{...item,title}:item)
    );
  }

  startTaskTimer(todo: any) {
    if (!todo.inputMinutes || todo.inputMinutes <= 0) return;
  
    // convert minutes -> seconds
    todo.timeLeft = todo.inputMinutes * 60;
  
    // prevent multiple running timers
    if (todo.intervalId) return;
  
    todo.intervalId = setInterval(() => {
      if (todo.timeLeft > 0) {
        this.todos.update(items =>
          items.map(item =>
            item.id === todo.id
              ? { ...item, timeLeft: item.timeLeft! - 1 }
              : item
          )
        );
      } else {
        this.stopTaskTimer(todo);
      }
    }, 1000);
  }
  
  stopTaskTimer(todo: any) {
    if (todo.intervalId) {
      clearInterval(todo.intervalId);
      todo.intervalId = null;
    }
  }
  
  formatTime(seconds?: number): string {
    if (!seconds) return "00:00";
  
    const m = Math.floor(seconds / 60).toString().padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  }
    
  private load(): Todo[]{
    try{ 
      const raw =localStorage.getItem(TODO_KEY);
      return raw?(JSON.parse(raw) as Todo[]):[];
    } catch{
      return[];
    }
  }
}
 