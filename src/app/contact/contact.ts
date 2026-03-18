import { Component } from '@angular/core';
import { Header } from '../header/header';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Api } from '../services/api';



@Component({
  selector: 'app-contact',
  imports: [Header,ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {

  reviewForm: FormGroup

  constructor(private api: Api, private fb: FormBuilder) {
    this.reviewForm = fb.group({
      name: ["", [Validators.required, Validators.pattern(`[a-zA-Z]*`)]],
      email: ["", [Validators.required, Validators.email]],
      message: ["", [Validators.required]]

    })
  }

  onAddClick() {
    if (this.reviewForm.valid) {
      // apicall

      let name = this.reviewForm.value.name
      let email = this.reviewForm.value.email
      let message = this.reviewForm.value.message

      this.api.addReview({ message, email, name }).subscribe({
        next: (res: any) => {
          alert("Successfully Added")
        }, error: (err: any) => {
          console.log(err)
          alert(err)
        }
      })
      this.reviewForm.reset()
    } else {
      alert("Please fill the form")
    }

  }

}
