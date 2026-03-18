import { Component, OnInit } from '@angular/core';
import { Api } from '../../services/api';
import { Sidebar } from "../sidebar/sidebar";

@Component({
  selector: 'app-downloadlist',
  imports: [Sidebar],
  templateUrl: './downloadlist.html',
  styleUrl: './downloadlist.css',
})
export class Downloadlist implements OnInit {

  ngOnInit(): void {
      this.getDownloads()
  }

  downloads:any=[]

  constructor(private api:Api){}

  getDownloads(){
    this.api.downloadedList().subscribe({
      next:(res:any)=>{
        this.downloads=res
      },error:(err:any)=>{
        alert("failed")
        console.log(err)
      }
    })
  }

}
