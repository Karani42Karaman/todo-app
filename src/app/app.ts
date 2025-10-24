import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

 

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CommonModule,FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('todo-app');
 todos: Todo[] = [
    { id: 1, text: 'Angular öğren', completed: false },
    { id: 2, text: 'To-Do uygulaması yap', completed: true },
    { id: 3, text: 'Backend entegrasyonu', completed: false }
  ];

  newTodo: string = '';
  filter: 'all' | 'active' | 'completed' = 'all';

  addTodo(): void {
    console.log('addTodo çağrıldı, newTodo:', this.newTodo);
    if (this.newTodo.trim()) {
      const newTask: Todo = {
        id: Date.now(),
        text: this.newTodo,
        completed: false
      };
      this.todos.push(newTask);
      this.newTodo = '';
      console.log('Yeni todo eklendi:', newTask);
    }
  }

  toggleTodo(id: number): void {
    console.log('toggleTodo çağrıldı, id:', id);
    const todo = this.todos.find(t => t.id === id);
    if (todo) {
      todo.completed = !todo.completed;
      console.log('Todo durumu değişti:', todo);
    }
  }

  deleteTodo(id: number): void {
    console.log('deleteTodo çağrıldı, id:', id);
    this.todos = this.todos.filter(t => t.id !== id);
    console.log('Todo silindi, kalan:', this.todos.length);
  }

  clearCompleted(): void {
    console.log('clearCompleted çağrıldı');
    this.todos = this.todos.filter(t => !t.completed);
  }

  setFilter(filter: 'all' | 'active' | 'completed'): void {
    console.log('Filter değişti:', filter);
    this.filter = filter;
  }

  get filteredTodos(): Todo[] {
    if (this.filter === 'active') return this.todos.filter(t => !t.completed);
    if (this.filter === 'completed') return this.todos.filter(t => t.completed);
    return this.todos;
  }

  get activeCount(): number {
    return this.todos.filter(t => !t.completed).length;
  }

  get completedCount(): number {
    return this.todos.filter(t => t.completed).length;
  }
}
