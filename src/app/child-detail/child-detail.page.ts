import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DataService, Child } from '../services/data';

@Component({
  selector: 'app-child-detail',
  templateUrl: './child-detail.page.html',
  styleUrls: ['./child-detail.page.scss'],
  standalone: false // <-- ISSO RESOLVE O ERRO DOS DETALHES DEFINITIVAMENTE!
})
export class ChildDetailPage implements OnInit {
  child: Child | undefined;

  constructor(private route: ActivatedRoute, private dataService: DataService) { }

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.child = this.dataService.getChildById(id);
  }

  getBadgeColor(status: string): string {
    switch(status) {
      case 'DONE': return 'primary';
      case 'PENDING': return 'warning';
      case 'OVERDUE': return 'danger';
      default: return 'medium';
    }
  }

  getStatusText(status: string): string {
    switch(status) {
      case 'DONE': return 'Aplicada';
      case 'PENDING': return 'Pendente';
      case 'OVERDUE': return 'Atrasada!';
      default: return '';
    }
  }
}