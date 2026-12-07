import { Component } from '@angular/core';

// Define a estrutura de cada mensagem
interface Mensagem {
  texto: string;
  tipo: 'sent' | 'received';
  horario: string;
}

@Component({
  selector: 'app-chatbuzino',
  templateUrl: './chatbuzino.html',
  styleUrl: './chatbuzino.css',
})

export class Chatbuzino {

  // Lista de mensagens da conversa
  mensagens: Mensagem[] = [
    {
      texto: 'Olá! Tudo bem? Vamos combinar o ponto de encontro?',
      tipo: 'received',
      horario: '10:30'
    },
    {
      texto: 'Olá! Tudo sim. Onde você pretende me encontrar?',
      tipo: 'sent',
      horario: '10:32'
    }
  ];

  // Função para enviar mensagens
  enviarMensagem(texto: string): void {

    if (!texto.trim()) {
      return;
    }

    const novaMensagem: Mensagem = {
      texto: texto.trim(),
      tipo: 'sent',
      horario: new Date().toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    this.mensagens.push(novaMensagem);
  }

  // Função para respostas rápidas
  respostaRapida(texto: string): void {
    this.enviarMensagem(texto);
  }

}