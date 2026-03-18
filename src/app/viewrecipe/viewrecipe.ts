import { Component, OnInit } from '@angular/core';
import { Header } from '../header/header';
import { ActivatedRoute } from '@angular/router';
import { Api } from '../services/api';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';


@Component({
  selector: 'app-viewrecipe',
  imports: [Header],
  templateUrl: './viewrecipe.html',
  styleUrl: './viewrecipe.css',
})
export class Viewrecipe implements OnInit {

  id: string = ""

  recipeData: any = {}

  constructor(private route: ActivatedRoute, private api: Api) { }

  ngOnInit(): void {
    this.route.params.subscribe({
      next: (val: any) => {
        console.log(val)
        this.id = val.id
        this.getData()
      }, error: (err: any) => {
        console.log(err)
      }
    })
  }

  getData() {
    this.api.getSingleRecipe(this.id).subscribe({
      next: (res: any) => {
        this.recipeData = res
      }, error: (err: any) => {
        console.log(err)
        alert("failed")
      }

    })
  }

  saveRecipeClick() {
    let reqBody = {
      recipeId: this.recipeData._id,
      recipeName: this.recipeData.name,
      recipeImage: this.recipeData.image,
      recipeCuisine: this.recipeData.cuisine

    }
    this.api.saveRecipe(reqBody).subscribe({
      next: (res: any) => {
        alert('saved')
      }, error: (err: any) => {
        alert('failed to save')
        console.log(err)
      }
    })
  }

  generatePDF() {

    let pdf = new jsPDF()

    pdf.setFontSize(16)
    pdf.setTextColor("red")
    pdf.text(this.recipeData.name, 10, 10)


    pdf.setFontSize(12)
    pdf.setTextColor("black")
    pdf.text(`Cuisine : ${this.recipeData.cuisine}`, 10, 20)
    pdf.text(`Servings : ${this.recipeData.servings}`, 10, 25)
    pdf.text(`Difficulty : ${this.recipeData.difficulty}`, 10, 30)
    pdf.text(`PrepTimeMinutes : ${this.recipeData.prepTimeMinutes}`, 10, 35)
    pdf.text(`Cooking Time :${this.recipeData.cookTimeMinutes}`, 10, 40)
    pdf.text(`Calories : ${this.recipeData.caloriesPerServing}`, 10, 45)


    let head = [['Ingredients Needed', "Instructions Needed"]]

    let body = []

    body.push([this.recipeData.ingredients, this.recipeData.instructions])

    autoTable(pdf, { head, body, startY: 50 })

    pdf.save("recipe.pdf")
  }


  downloadRec() {
    let reqBody = {
      RecipeID: this.recipeData._id,
      recipeName: this.recipeData.name,
      RecipeCuisine: this.recipeData.cuisine

    }

    this.api.downloadRecipe(reqBody).subscribe({
      next: (res: any) => {
        this.generatePDF()
        alert("Downloaded")
      }, error: (err: any) => {
        console.log(err)
      }
    })

  }

}





