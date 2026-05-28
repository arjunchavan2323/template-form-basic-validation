import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
  title = 'template-form-basic-validation';
@ViewChild('signupform' ) signupform !:NgForm

 mocarr=[ {
  contactmode:"phone",},
  {
   contactmode:"email", 

 }]
 




  userDetail=

{
    "username": "ssss",
    "email": "arjunchavan1791@gmail.com",
    "secreateoption": "favspot",
    "Answers": "dd",
    "issubscribe": true,
    "Mocphone": "phone"
}
  

   onsubmit(){

if(this.signupform.invalid){
  return this.signupform.form.markAllAsTouched()
}else{

}

  }


  ngOnInit(): void {
   
  }

  oneditbtn(){
 this.signupform.form.patchValue(this.userDetail)
  }
}
