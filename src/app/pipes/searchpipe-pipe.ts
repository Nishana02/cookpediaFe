import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'searchpipe',
})
export class SearchpipePipe implements PipeTransform {

  transform(allRecipes: any, searchKey: string): any {

    let result: any = []

    if (!allRecipes || searchKey == "") {
      return allRecipes
    } else {
      result = allRecipes.filter((eachRecipe: any) =>
        eachRecipe.name.toLowerCase().includes(searchKey.toLowerCase()))
      return result
    }
  }

}
