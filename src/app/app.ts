import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  novaTarefa: string = '';
  tarefas: { nome: string; concluida: boolean }[] = [];

  get totalTarefas(): number {
    return this.tarefas.length;
  }

  get tarefasConcluidas(): number {
    return this.tarefas.filter((tarefa) => tarefa.concluida).length;
  }

  get tarefasPendentes(): number {
    return this.totalTarefas - this.tarefasConcluidas;
  }

  adicionarTarefa() {
    if (this.novaTarefa.trim() === '') {
      alert('Por favor, insira uma tarefa valida.');
      return;
    }

    this.tarefas.unshift({ nome: this.novaTarefa.trim(), concluida: false });
    this.novaTarefa = '';
  }

  concluirTarefa(indice: number) {
    this.tarefas[indice].concluida = !this.tarefas[indice].concluida;
  }

  removerTarefa(indice: number) {
    this.tarefas.splice(indice, 1);
  }
}
