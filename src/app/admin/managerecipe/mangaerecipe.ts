import { Component, NgModule, OnInit } from '@angular/core';
import { Sidebar } from '../sidebar/sidebar';
import { Api } from '../../services/api';
import { recipeModel } from './recipeModel';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-mangaerecipe',
  imports: [Sidebar, FormsModule],
  templateUrl: './mangaerecipe.html',
  styleUrl: './mangaerecipe.css',
})
export class Mangaerecipe implements OnInit {

  recipeData: recipeModel = {}

  cuisineArray: any = []

  allRecipes: any = []

  dummyMealArray: any = []

  mealTypeArray: any = []

  ingredientsArray: any = []

  instructionsArray: any = []

  inputMealType: any = []

  id:any=null

 

  constructor(private api: Api,private route:ActivatedRoute) { }

   ngOnInit(): void {
    this.getRecipes()
    this.route.params.subscribe((res:any)=>{
      this.id=res.id
    })
  }

  getRecipes() {
    this.api.getAllRecipes().subscribe((res: any) => {
      this.allRecipes = res
      if(this.id){
        this.recipeData=this.allRecipes.find((eachRecipe:any)=>eachRecipe._id==this.id)

        this.ingredientsArray=this.recipeData.ingredients

        this.instructionsArray=this.recipeData.instructions

        this.inputMealType=this.recipeData.mealType
      }

      this.allRecipes.forEach((eachRecipe: any) => {
        if (!this.cuisineArray.includes(eachRecipe.cuisine)) {
          this.cuisineArray.push(eachRecipe.cuisine)
        }
      })

      this.dummyMealArray = this.allRecipes.map((eachRecipe: any) => eachRecipe.mealType)

      this.dummyMealArray = this.dummyMealArray.flat(Infinity)

      this.dummyMealArray.forEach((eachMeal: any) => {
        if (!this.mealTypeArray.includes(eachMeal)) {
          this.mealTypeArray.push(eachMeal)
        }
      })

      console.log(this.mealTypeArray)
    })
  }

  addIngredient(input: any) {
    if (input.value) {
      this.ingredientsArray.push(input.value)
    }
  }
  addInstruction(input: any) {
    if (input.value) {
      this.instructionsArray.push(input.value)
    }
  }

  removeIngredient(item: any) {
    this.ingredientsArray = this.ingredientsArray.filter((eachIng: string) => eachIng != item)
  }

  removeInstruction(item: any) {
    this.instructionsArray = this.instructionsArray.filter((eachIns: string) => eachIns != item)
  }

  mealTypeChange(event: any) {
    if (event.target.checked) {
      this.inputMealType.push(event.target.name)
    } else {
      this.inputMealType = this.inputMealType.filter((eachMeal: any) => eachMeal != event.target.name)

    }
  }

  addRecipeClick() {
    this.recipeData.ingredients = this.ingredientsArray
    this.recipeData.instructions = this.instructionsArray
    this.recipeData.mealType = this.inputMealType

    const { name, ingredients,
      instructions,
      prepTimeMinutes,
      cookTimeMinutes,
      servings,
      difficulty,
      cuisine,
      caloriesPerServing,
      image,
      mealType } = this.recipeData

      if(name&& ingredients&&
      instructions&&
      prepTimeMinutes&&
      cookTimeMinutes&&
      servings&&
      difficulty&&
      cuisine&&
      caloriesPerServing&&
      image&&
      mealType ){
        // proceed to apicall

        this.api.addRecipe(this.recipeData).subscribe({
          next:(res:any)=>{
            alert("Added")
          },error:(err:any)=>{
            console.log(err)
          }
        })
      }else{
        alert("Please fill the form")
      }
  }

   EditRecipeClick() {
    this.recipeData.ingredients = this.ingredientsArray
    this.recipeData.instructions = this.instructionsArray
    this.recipeData.mealType = this.inputMealType

    const { name, ingredients,
      instructions,
      prepTimeMinutes,
      cookTimeMinutes,
      servings,
      difficulty,
      cuisine,
      caloriesPerServing,
      image,
      mealType } = this.recipeData

      if(name&& ingredients&&
      instructions&&
      prepTimeMinutes&&
      cookTimeMinutes&&
      servings&&
      difficulty&&
      cuisine&&
      caloriesPerServing&&
      image&&
      mealType ){
        // proceed to apicall

        this.api.editRecipe(this.id,this.recipeData).subscribe({
          next:(res:any)=>{
            alert("Edited")
          },error:(err:any)=>{
            console.log(err)
          }
        })
      }else{
        alert("Please fill the form")
      }
  }

   

}
