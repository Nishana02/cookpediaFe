import { Component, OnInit } from '@angular/core';
import { Sidebar } from '../sidebar/sidebar';
import { Api } from '../../services/api';


@Component({
  selector: 'app-reviewlist',
  imports: [Sidebar],
  templateUrl: './reviewlist.html',
  styleUrl: './reviewlist.css',
})
export class Reviewlist implements OnInit {

  ngOnInit(): void {
    this.getData()
  }

  reviews: any = []

  constructor(private api: Api) { }

  getData() {
    this.api.getAllFeedbacks().subscribe({
      next: (res: any) => {
        this.reviews = res
      }, error: (err: any) => {
        alert(err)
        console.log(err)
      }
    })
  }

  updateStatus(id: string, status: string) {
    this.api.updateStatusOfReview(id, { status }).subscribe({
      next: (re: any) => {
        this.getData()
      }, error: (err: any) => {
        alert(err)
        console.log(err)
      }
    })
  }


}
