import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Master } from '../../service/master';

@Component({
  selector: 'app-register-event',
  imports: [ReactiveFormsModule],
  templateUrl: './register-event.html',
  styleUrl: './register-event.css',
})
export class RegisterEvent {

  submissionForm:FormGroup = new FormGroup({
    submissionId: new FormControl(0),
    competitionId: new FormControl(0),
    userId: new FormControl(0),
    projectTitle: new FormControl(""),
    description: new FormControl(""),
    githubLink: new FormControl(""),
  submissionDate: new FormControl(new Date()),
  status: new FormControl(""),
  rank: new FormControl(0)
});

masterService = inject(Master);

  constructor(private activatedRoute: ActivatedRoute){
    this.activatedRoute.params.subscribe((res:any) =>{
      this.submissionForm.controls['competitionId'].setValue(res['id']);
    });
    const localData1 = localStorage.getItem('hackathonuser');
    console.log('localData', localData1);
    if (localData1 != null) {
      const userData = JSON.parse(localData1);
      this.submissionForm.controls['userId'].setValue(userData.userId);
    }
  }

  onSubmit(){

    this.masterService.onSubmiteventsProjects(this.submissionForm.value).subscribe((res:any) =>{
      alert("Registeration submitted successfully!");
      this.submissionForm.reset();
    });
  }

}
