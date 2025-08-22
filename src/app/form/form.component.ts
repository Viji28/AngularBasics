import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { NgIf } from "@angular/common";

@Component({
  selector: 'app-form',
  imports: [ReactiveFormsModule, RouterOutlet, NgIf],
  templateUrl: './form.component.html',
  styleUrl: './form.component.css'
})
export class FormComponent {

  // Group the controls into a single FormGroup
 profileform=new FormGroup({
   name:new FormControl('', [Validators.required, Validators.minLength(5), Validators.maxLength(15)]),
    pass:new FormControl('', [Validators.required, Validators.minLength(5)]),
    mail: new FormControl('', [Validators.required, Validators.pattern('[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$')])
   }
  )
  onsubmit()
  {
   console.log(this.profileform.value)
 }

 get name() {
  return this.profileform.get('name');
}

get pass() {
  return this.profileform.get('pass');
 }
get mail() {
  return this.profileform.get('mail');
}

//WIthout Validations
  // name=new FormControl();
  // pass=new FormControl();
  // display()
  // {
  //   console.log(this.name.value);
  //   alert(`Form Submitted by ${this.name.value} successfully!!!`);
  // }

  // onsubmit() {
  //   alert(`Form Submitted! \n UserName: ${this.name.value} \n Password: ${this.pass.value}`);
  // }
} 