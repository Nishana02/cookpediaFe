import { Component, OnInit } from '@angular/core';
import { Header } from '../header/header';
import { Api } from '../services/api';
import { FormsModule } from '@angular/forms';
import { SearchpipePipe } from '../pipes/searchpipe-pipe';
import { Router } from '@angular/router';

@Component({
  selector: 'app-recipes',
  imports: [Header, FormsModule, SearchpipePipe],
  templateUrl: './recipes.html',
  styleUrl: './recipes.css',
})
export class Recipes implements OnInit {

  allRecipes: any = []
  dummyAllRecipes: any = []
  cuisineArray: any = []
  dummyMealArray: any = []
  mealArray: any = []

  searchKey: string = ""

  ngOnInit(): void {
    this.getData()
  }

  constructor(private api: Api, private router: Router) { }

  getData() {
    this.api.getAllRecipes().subscribe({
      next: (res: any) => {
        console.log(res)
        this.allRecipes = res
        this.dummyAllRecipes = res

        this.allRecipes.forEach((eachRecipe: any) => {
          if (!this.cuisineArray.includes(eachRecipe.cuisine)) {
            this.cuisineArray.push(eachRecipe.cuisine)
          }
        })

        this.allRecipes.forEach((eachRecipe: any) => {
          this.dummyMealArray.push(eachRecipe.mealType)
        })

        this.dummyMealArray = this.dummyMealArray.flat(Infinity)

        this.dummyMealArray.forEach((eachMeal: any) => {
          if (!this.mealArray.includes(eachMeal)) {
            this.mealArray.push(eachMeal)
          }
        })


        console.log(this.mealArray)

        console.log(this.cuisineArray)


      }, error: (err: any) => {
        console.log(err)
      }
    })
  }

  filterRecipe(key: any, value: any) {
    this.allRecipes = this.dummyAllRecipes.filter((eachRecipe: any) => eachRecipe[key].includes(value))
  }

  onCardClick(id:any) {
    let token = localStorage.getItem("token")
    if (token) {
      this.router.navigateByUrl(`/view/${id}/recipe`)

    } else {
      alert('Please Login')
    }
  }

}
