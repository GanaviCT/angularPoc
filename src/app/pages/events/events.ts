import { Component, inject, OnInit } from '@angular/core';
import { Competation } from '../../models/competation';
import { FormsModule } from '@angular/forms';
import { Master } from '../../service/master';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-events',
  imports: [FormsModule, DatePipe, RouterLink],
  templateUrl: './events.html',
  styleUrl: './events.css',
})
export class Events implements OnInit {
  competationObj: Competation = new Competation(0, '', '', new Date(), new Date(), 'Upcoming');
  masterService = inject(Master);
  eventData: Competation[] = [];

  ngOnInit(): void {
      this.getAllData();
  }

  getAllData() {
    this.masterService.getAllCompetations().subscribe({
      next: (response) => {
        this.eventData = response;
      },
      error: (error) => {
        console.log(error);
      }
    })
  }

  onSave() {
    this.masterService.onSaveCompetation(this.competationObj).subscribe({
      next: (response) => {
        alert('Competition Created Successfully!');
      },
      error: (error) => {
        alert('Failed to Create Competition!');
      }
    });
  }

}
