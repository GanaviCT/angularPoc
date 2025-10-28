import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { Competation } from '../models/competation';

@Injectable({
  providedIn: 'root'
})
export class Master {
  
  $loginDone: Subject<void> = new Subject<void>();

  constructor(private http: HttpClient) { }

  //events
  onSaveCompetation(data: Competation) {
    return this.http.post("https://api.freeprojectapi.com/api/ProjectCompetition/competition", data);
  }

  //events projects
  onSubmiteventsProjects(data: any) {
    return this.http.post("https://api.freeprojectapi.com/api/ProjectCompetition/project", data);
  }

  //get all competations
  getAllCompetations() {
    return this.http.get<Competation[]>("https://api.freeprojectapi.com/api/ProjectCompetition/GetAllCompetition");
  }
//projects competations id
   getAllSubmissionsByCompetitionId(competitionId: number) {
    return this.http.get<Competation[]>(`https://api.freeprojectapi.com/api/ProjectCompetition/project/byCompetition/${competitionId}`);
  }

  //approve submission
  approveSubmission(submissionId: number) {
    return this.http.put(`https://api.freeprojectapi.com/api/ProjectCompetition/project/approve/${submissionId}`, {});
  }

   //reject submission
  rejectSubmission(submissionId: number) {
    return this.http.put(`https://api.freeprojectapi.com/api/ProjectCompetition/project/reject/${submissionId}`, {});
  }

     //winner submission
  winnerSubmission(submissionId: number) {
    return this.http.put(`https://api.freeprojectapi.com/api/ProjectCompetition/project/winner/${submissionId}`, {});
  }

  dashboardData() {
    return this.http.get<any>("https://api.freeprojectapi.com/api/ProjectCompetition/GetDashboardSummary");
  }                     
}
