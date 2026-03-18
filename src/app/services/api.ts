import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root',
})
export class Api {

  baseUrl: string = "https://cookpediabe.onrender.com"


  // Dependency injection
  constructor(private http: HttpClient) { }

  appendToken() {

    let token = localStorage.getItem("token")

    let headers = new HttpHeaders()

    if (token) {
      headers = headers.append('Authorization', `Bearer ${token}`)
    }

    return { headers }
  }

  getLimitedRecipes() {
    return this.http.get(`${this.baseUrl}/getLimitedRecipes`)
  }

  getAllRecipes() {
    return this.http.get(`${this.baseUrl}/getAllRecipes`)
  }

  registerApi(reqBody: any) {
    return this.http.post(`${this.baseUrl}/register`, reqBody)
  }

  loginApi(reqBody: any) {
    return this.http.post(`${this.baseUrl}/login`, reqBody)
  }

  addReview(reqBody: any) {
    return this.http.post(`${this.baseUrl}/addReview`, reqBody)
  }

  getAllUsers() {
    return this.http.get(`${this.baseUrl}/getAllUsers`, this.appendToken())
  }

  getAllFeedbacks() {
    return this.http.get(`${this.baseUrl}/allReviews`, this.appendToken())
  }

  updateStatusOfReview(id: string, reqBody: any) {
    return this.http.patch(`${this.baseUrl}/${id}/updateStatusReview`, reqBody, this.appendToken())

  }

  getApprovedReviews(){
    return this.http.get(`${this.baseUrl}/approvedReviews`)
  }

  getSingleRecipe(id:string){
    return this.http.get(`${this.baseUrl}/${id}/getSingleRecipe`,this.appendToken())
  }

  saveRecipe(reqBody:any){
    return this.http.post(`${this.baseUrl}/saveRecipe`,reqBody,this.appendToken())
  }

  downloadRecipe(reqBody:any){
    return this.http.post(`${this.baseUrl}/addToDownloads`,reqBody,this.appendToken())
  }

  downloadedList(){
    return this.http.get(`${this.baseUrl}/getAllDownloads`,this.appendToken())
  }

  addRecipe(reqBody:any){
    return this.http.post(`${this.baseUrl}/addRecipe`,reqBody,this.appendToken())
  }

  editRecipe(id:any,reqBody:any){
    return this.http.put(`${this.baseUrl}/${id}/editRecipe`,reqBody,this.appendToken())
  }

  deleteRecipe(id:any){
    return this.http.delete(`${this.baseUrl}/${id}/deleteRecipe`,this.appendToken())
  }
}
