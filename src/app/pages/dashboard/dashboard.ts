import { Component, inject, OnInit } from '@angular/core';
import { Master } from '../../service/master';
import { NgForm } from '@angular/forms';
import { CommonModule, NgClass } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [ NgClass, CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {

  masterService = inject(Master);

  dashboardData: any[] = [];
  dashboardCards: any[] = []; 

  ngOnInit() {
    this.dashboard();
  }

  dashboard() {
    this.masterService.dashboardData().subscribe((res: any) => {
      console.log(res);
      this.dashboardData = res;
      this.dashboardCards = [
      { label: 'Total Users', value: res.totalUsers, icon: 'fa-users', gradient: 'gradient-1' },
      { label: 'Total Competitions', value: res.totalCompetitions, icon: 'fa-trophy', gradient: 'gradient-2' },
      { label: 'Ongoing Competitions', value: res.ongoingCompetitions, icon: 'fa-clock-o', gradient: 'gradient-3' },
      { label: 'Completed Competitions', value: res.completedCompetitions, icon: 'fa-check-circle', gradient: 'gradient-4' },
      { label: 'Upcoming Competitions', value: res.upcomingCompetitions, icon: 'fa-calendar', gradient: 'gradient-5' },
      { label: 'Total Submissions', value: res.totalProjectSubmissions, icon: 'fa-upload', gradient: 'gradient-6' },
      { label: 'Pending Submissions', value: res.pendingSubmissions, icon: 'fa-hourglass-half', gradient: 'gradient-7' },
      { label: 'Approved Submissions', value: res.approvedSubmissions, icon: 'fa-thumbs-up', gradient: 'gradient-8' },
      { label: 'Rejected Submissions', value: res.rejectedSubmissions, icon: 'fa-thumbs-down', gradient: 'gradient-9' },
      { label: 'Winners Declared', value: res.winnersDeclared, icon: 'fa-star', gradient: 'gradient-3' }
    ];
    });
  }
}
