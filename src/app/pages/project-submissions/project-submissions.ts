import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Master } from '../../service/master';

@Component({
  selector: 'app-project-submissions',
  imports: [],
  templateUrl: './project-submissions.html',
  styleUrl: './project-submissions.css',
})
export class ProjectSubmissions {

  currentCompetitionId: number = 0;
  masterService = inject(Master);
  submissionsList: any[] = [];

  constructor(private activatedRoute: ActivatedRoute){
    this.activatedRoute.params.subscribe((res:any) =>{
      this.currentCompetitionId = res.id;
      this.getAllSubmissions();
    });
  }

getAllSubmissions(){
  this.masterService.getAllSubmissionsByCompetitionId(this.currentCompetitionId).subscribe((res:any) =>{
    this.submissionsList = res;
  });
}

onApprove(submissionId: number){
  this.masterService.approveSubmission(submissionId).subscribe((res:any) =>{
    this.getAllSubmissions()
  }, error =>{
    this.getAllSubmissions()
  });
}

onReject(submissionId: number){
  this.masterService.rejectSubmission(submissionId).subscribe((res:any) =>{
    this.getAllSubmissions();
  }, error =>{
    this.getAllSubmissions();
  });
}

  onWinner(submissionId: number){
    this.masterService.winnerSubmission(submissionId).subscribe((res:any) =>{
      this.getAllSubmissions();
      alert('Marked as Winner successfully!');
    }, error =>{
      this.getAllSubmissions();
    });
  }
}
