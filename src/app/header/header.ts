import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from "@angular/router";

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {

  token:any=""

  constructor(private router:Router){

  }

  ngOnInit(): void {
      this.token=localStorage.getItem('token')||null
  }

  onLogoutClick(){
    localStorage.clear()
    this.router.navigateByUrl("/login")

  }

}
