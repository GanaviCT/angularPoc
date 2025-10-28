import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { Master } from '../../service/master';
import { Competation } from '../../models/competation';
import { AsyncPipe, DatePipe } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [RouterLink, AsyncPipe],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home {
//Observables
  $eventCompetation: Observable<Competation[]> = new Observable<Competation[]>();
  masterService = inject(Master);

  constructor() {
    this.$eventCompetation = this.masterService.getAllCompetations();
  }
  
}
