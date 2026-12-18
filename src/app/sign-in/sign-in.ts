import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { KeyValuePipe } from '@angular/common';
import { Card } from '../common-components/card/card';

@Component({
  selector: 'app-sign-in',
  imports: [ReactiveFormsModule, KeyValuePipe, Card],
  templateUrl: './sign-in.html',
  styleUrl: './sign-in.css',
})
export class SignIn {

  f = inject(FormBuilder)

  signIn = this.f.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]]
  })

  formErrorMessages: Record<string, string> = {}

  get errorCount(): number {
    return Object.keys(this.formErrorMessages).length;
  }

  submit(): void {

    this.formErrorMessages = {};

    if (this.signIn.invalid) {

      this.signIn.markAllAsTouched();

      const emailControl = this.signIn.get('email');
      const passwordControl = this.signIn.get('password');

      // Email validation
      if (emailControl?.hasError('required')) {
        this.formErrorMessages['email'] = 'Email is required';
      } else if (emailControl?.hasError('email')) {
        this.formErrorMessages['email'] = 'Email is invalid';
      }

      // Password validation
      if (passwordControl?.hasError('required')) {
        this.formErrorMessages['password'] = 'Password is required';
      }
    }

    console.log('Form Submitted:', this.signIn.value);
  }

}
