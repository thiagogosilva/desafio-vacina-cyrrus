import { Injectable } from '@angular/core';

export interface Vaccine {
  id: number;
  name: string;
  status: 'DONE' | 'PENDING' | 'OVERDUE';
  dueDate: string;
}

export interface Child {
  id: number;
  name: string;
  age: string;
  photoUrl: string;
  vaccines: Vaccine[];
}

export interface Campaign {
  title: string;
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  
  // Cenário 3: Campanhas Ativas
  public campaigns: Campaign[] = [
    { title: 'Campanha de Inverno', description: 'Vacinação contra Influenza liberada para crianças de 6 meses a 5 anos.' }
  ];

  // Cenário 4: Múltiplas crianças com históricos distintos
  // Cenários 1 e 2: Identificação clara de status
  public children: Child[] = [
    {
      id: 1,
      name: 'Lucas',
      age: '2 anos',
      photoUrl: 'https://i.pravatar.cc/150?img=11',
      vaccines: [
        { id: 1, name: 'BCG', status: 'DONE', dueDate: '15/01/2024' },
        { id: 2, name: 'Poliomielite 1ª Dose', status: 'DONE', dueDate: '15/03/2024' },
        { id: 3, name: 'Febre Amarela', status: 'PENDING', dueDate: '15/07/2026' } // Amarela = Pendente
      ]
    },
    {
      id: 2,
      name: 'Mariana',
      age: '4 anos',
      photoUrl: 'https://i.pravatar.cc/150?img=5',
      vaccines: [
        { id: 1, name: 'BCG', status: 'DONE', dueDate: '10/05/2022' },
        { id: 2, name: 'Tríplice Viral', status: 'DONE', dueDate: '10/05/2023' },
        { id: 3, name: 'Reforço DTP', status: 'OVERDUE', dueDate: '10/05/2026' } // Laranja = Atrasada
      ]
    }
  ];

  constructor() { }

  getChildren() { return this.children; }
  getCampaigns() { return this.campaigns; }
  getChildById(id: number) { return this.children.find(c => c.id === id); }
}