import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-form-validation',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form-validation.component.html',
})
export class FormValidationComponent {
  signUpForm = new FormGroup({
    username: new FormControl('', [Validators.required]),
    passwrd: new FormControl('', [Validators.required]),
    confirmPasswrd: new FormControl(''),
    mail: new FormControl('')
  });

  get username() { return this.signUpForm.get('username'); }
  get passwrd() { return this.signUpForm.get('passwrd'); }

  onSubmit() {
    console.log('Form Submitted!', this.signUpForm.value);
  }
}