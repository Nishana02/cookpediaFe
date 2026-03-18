import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Userlist } from './userlist/userlist';
import { Recipelist } from './recipelist/recipelist';
import { Reviewlist } from './reviewlist/reviewlist';
import { Mangaerecipe } from './managerecipe/mangaerecipe';
import { Downloadlist } from './downloadlist/downloadlist';


const routes: Routes = [
  {
    path:"",
    component:Dashboard
  },
  {
    path:"users",
    component:Userlist
  },
  {
    path:"downloads",
    component:Downloadlist
  },
  {
    path:"recipes",
    component:Recipelist
  },
  {
    path:"reviews",
    component:Reviewlist
  },
  {
    path:"addRecipe",
    component:Mangaerecipe
  },
  {
    path:"edit/:id/recipe",
    component:Mangaerecipe
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
