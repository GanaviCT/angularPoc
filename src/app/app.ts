import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Master } from './service/master';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('HackathonProject');
  loggedData: any;
  masterService = inject(Master);

  constructor() {
    this.readLocalData();
    this.masterService.$loginDone.subscribe(() => {
      this.readLocalData();
    });
  }

  readLocalData() {
const localData =  localStorage.getItem("hackathonuser");
    if(localData !== null) {
      this.loggedData = JSON.parse(localData);
    }
  }

  logout() {
    localStorage.removeItem("hackathonuser");
    this.loggedData = undefined;
    window.location.reload();
  }
}
