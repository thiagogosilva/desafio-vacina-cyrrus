import { Component, OnInit } from '@angular/core';
import { DataService, Child, Campaign } from '../services/data';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false // <-- ISSO RESOLVE O ERRO DA HOME DEFINITIVAMENTE!
})
export class HomePage implements OnInit {
  children: Child[] = [];
  campaigns: Campaign[] = [];

  constructor(private dataService: DataService, private router: Router) {}

  ngOnInit() {
    this.children = this.dataService.getChildren();
    this.campaigns = this.dataService.getCampaigns();
  }

  goToDetails(id: number) {
    this.router.navigate(['/child-detail', id]);
  }
}