import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Header } from '../header/header';
import { Api } from '../services/api';
import { Router } from '@angular/router';
FormGroup

@Component({
  selector: 'app-register',
  imports: [Header, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  //DI

  registerForm: FormGroup

  constructor(private fb: FormBuilder, private api: Api,private router:Router) {

    this.registerForm = fb.group({
      username: ['', [Validators.required, Validators.pattern(`[a-zA-Z]*`)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]]
    })

  }

  onRegisterClick() {
    if (this.registerForm.valid) {
      // procceed

      let username = this.registerForm.value.username
      let email = this.registerForm.value.email
      let password = this.registerForm.value.password

      this.api.registerApi({ username, email, password }).subscribe({
        next: (res: any) => {
          console.log(res)
          alert("Registered")
          this.router.navigateByUrl('/login')
        }, error: (err: any) => {
          alert("Registration failed")
          console.log(err)

        }
      })

    } else {
      alert("Please fill the form")
    }
  }

}
