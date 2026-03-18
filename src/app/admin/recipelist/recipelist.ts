import { Component, OnInit } from '@angular/core';
import { Header } from '../../header/header';
import { Sidebar } from '../sidebar/sidebar';
import { Api } from '../../services/api';
import { Router, RouterLink } from '@angular/router';
import { routes } from '../../app.routes';




@Component({
  selector: 'app-recipelist',
  imports: [Sidebar,RouterLink],
  templateUrl: './recipelist.html',
  styleUrl: './recipelist.css',
})
export class Recipelist implements OnInit {

recipeArray:any=[]
  constructor(private api:Api,private router:Router){}

  ngOnInit(): void {
      this.getData()
  }

  onEditClick(id:string){
    this.router.navigateByUrl(`admin/edit/${id}/recipe`)

  }

  

  getData(){
    this.api.getAllRecipes().subscribe({
      next:(res:any)=>{
        this.recipeArray=res
      },error:(err:any)=>{
        console.log(err)
      }

    })

  
  }

 DeleteRecipeClick(id:string) {
  this.api.deleteRecipe(id).subscribe({
    next:(res:any)=>{
      alert("Deleted")
      this.getData()

    },error:(err:any)=>{
      console.log(err)
    }
  })
}



}
