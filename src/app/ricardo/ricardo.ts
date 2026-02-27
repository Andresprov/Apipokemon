import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ricardo',
  imports: [FormsModule, CommonModule],
  templateUrl: './ricardo.html',
  styleUrl: './ricardo.css',
})
export class Ricardo {
tarea: string = '';
  lista: string[] = [];

  add() {
    if (this.tarea.trim() !== '') {
      this.lista.push(this.tarea);
      this.tarea = '';
    }
  }
}