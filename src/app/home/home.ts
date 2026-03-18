import { Component, OnInit } from '@angular/core';
import { Header } from '../header/header';
import { Api } from '../services/api';

@Component({
  selector: 'app-home',
  imports: [Header],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {

  limitedRecipes: any = []

  reviewList: any = []

  ngOnInit(): void {
    this.getData()
    this.getReviewData()
  }


  // di
  constructor(private api: Api) { }

  getData() {
    this.api.getLimitedRecipes().subscribe({
      next: (res: any) => {
        console.log(res)
        this.limitedRecipes = res
      }, error: (err: any) => {
        console.log(err)
      }
    })
  }


  getReviewData() {
    this.api.getApprovedReviews().subscribe({
      next: (res: any) => {
        this.reviewList = res
      }, error: (err: any) => {
        alert(err)
        console.log(err)
      }
    })
  }

}
