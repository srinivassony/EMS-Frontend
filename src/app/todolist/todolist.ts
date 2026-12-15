import { Component, inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { TimeFormatPipe } from '../pipes/time-format/time-format-pipe';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faPenToSquare,
  faTrashCan,
  IconDefinition
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-todolist',
  imports: [CommonModule, TimeFormatPipe, FontAwesomeModule],
  templateUrl: './todolist.html',
  styleUrl: './todolist.css',
})
export class Todolist {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  title = "todo list"

  inputValue: any = '';

  todoList: {
    value: string,
    time: Date,
    icon1: IconDefinition,
    icon2: IconDefinition
  }[]
    = [];

  ngOnInit(): void {
    if (!this.isBrowser) return;

    const savedTodos = localStorage.getItem('todoList') ?? null;

    if (savedTodos) {
      this.todoList = JSON.parse(savedTodos).map((todo: any) => ({
        ...todo,
        time: new Date(todo.time)
      }));
    }
  }

  submitChanges(): void {
    if (!this.inputValue.trim()) return
    this.todoList.push({
      value: this.inputValue,
      time: new Date(),
      icon1: faPenToSquare,
      icon2: faTrashCan
    })
    this.inputValue = ''
    this.saveTodos();
  }

  removeTodoList(index: number): void {
    if (!this.isBrowser) return;

    const data = localStorage.getItem('todoList');
    const param = data ? JSON.parse(data) : []
    const finalData = param.slice(0, index)

    this.todoList = finalData.map((todo: any) => ({
      ...todo,
      time: new Date(todo.time)
    }));

    this.saveTodos();
  }

  deleteTodoList(index: number): void {
    this.removeTodoList(index);
  }

  private saveTodos(): void {
    if (!this.isBrowser) return;

    localStorage.setItem(
      'todoList',
      JSON.stringify(this.todoList)
    );
  }
}
