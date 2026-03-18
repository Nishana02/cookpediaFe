import { Component, OnInit } from '@angular/core';
import { Sidebar } from '../sidebar/sidebar';
import { Api } from '../../services/api';



@Component({
  selector: 'app-userlist',
  imports: [Sidebar],
  templateUrl: './userlist.html',
  styleUrl: './userlist.css',
})
export class Userlist implements OnInit {



  userArray:any=[]

  constructor(private api:Api){}

  ngOnInit(): void {
      this.getData()
  }

  getData(){
    this.api.getAllUsers().subscribe({
      next:(res:any)=>{
        this.userArray=res
      },error:(err:any)=>{
        alert(err)
        console.log(err)
      }
    })
  }
}
