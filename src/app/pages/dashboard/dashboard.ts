import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Hunter } from '../../services/hunter-service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [ RouterLink, CommonModule ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})

export class Dashboard implements OnInit{
  totalHunters = 0;
  totalWeapons = 14;
  totalMonsters = 18;
  today: string = '';

  constructor(private hunterService: Hunter) {}
  ngOnInit(): void {
    this.today = new Date().toLocaleDateString();
    this.loadHunters(); {
    }
  }

  loadHunters() {
    this.hunterService.getHunters().subscribe({
      next:(data:any)=>{
        this.totalHunters=data.length;
      },
      error:(err)=>{
        console.error(err);
      }
    });
  }
}

