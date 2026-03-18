import { Component } from '@angular/core';
import { Header } from '../header/header';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RegularExpressionLiteralExpr } from '@angular/compiler';
import { Api } from '../services/api';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  imports: [Header,ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  loginForm:FormGroup

  constructor(private fb:FormBuilder,private api:Api,private router:Router){
    this.loginForm=fb.group({
      email:['',[Validators.required,Validators.email]],
      password:['',[Validators.required]]
    })
  }

  onLoginClick(){
    if(this.loginForm.valid){

      let email=this.loginForm.value.email
      let password=this.loginForm.value.password

      this.api.loginApi({email,password}).subscribe({
        next:(res:any)=>{
          console.log(res) 
          localStorage.setItem('token',res.token)
          localStorage.setItem('user',JSON.stringify(res.existingUser))
          alert("logged in")
          if(res.existingUser.userType=="admin"){
            this.router.navigateByUrl("/admin")
          }else{
            this.router.navigateByUrl("/")
          }
        },error:(err:any)=>{
          console.log(err)
          alert("loggin failed")
        }
      })

    }else{
      alert("Please fill the form")
    }
  }

}
