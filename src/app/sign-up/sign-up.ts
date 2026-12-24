import { Component, inject } from '@angular/core';
import { Card } from '../common-components/card/card';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { KeyValuePipe } from '@angular/common';

@Component({
  selector: 'app-sign-up',
  imports: [Card, RouterLink, ReactiveFormsModule, KeyValuePipe],
  templateUrl: './sign-up.html',
  styleUrl: './sign-up.css',
})
export class SignUp {
  router = inject(ActivatedRoute)
  role = '';
  f = inject(FormBuilder)
  formErrorMessages: Record<string, string> = {}
  loading: boolean = false;

  ngOnInit(): void {
    this.role = this.router.snapshot.paramMap.get('role') ?? '';
  }

  get errorCount(): number {
    return Object.keys(this.formErrorMessages).length;
  }

  signUp = this.f.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(3),
    Validators.pattern(/^(?=.*[A-Za-z])(?=.*\d).+$/)]]
  })

  async submit() {
    this.formErrorMessages = {};

    if (this.signUp.invalid) {

      this.signUp.markAllAsTouched();

      const nameControl = this.signUp.get('name');
      const emailControl = this.signUp.get('email');
      const passwordControl = this.signUp.get('password');
      console.log('nameControl', nameControl)
      // Name validation
      if (nameControl?.hasError('required')) {
        this.formErrorMessages['name'] = 'Name is required';
      } else if (nameControl?.hasError('minlength')) {
        this.formErrorMessages['name'] = 'Name should be at least 3 characters';
      }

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

    try {

      this.loading = true

    } catch (error) {
      this.loading = false
      this.formErrorMessages['error'] = error instanceof Error ? error.message : 'Registration failed.';
    }
  }
}
