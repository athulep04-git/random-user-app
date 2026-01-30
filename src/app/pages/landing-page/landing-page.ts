import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Apiservice } from '../../services/apiservice';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.css',
})
export class LandingPage {

  istrue: boolean = false;
  firstName: string = '';
  lastName: string = '';
  email: string = '';
  gender: string = '';
  age: number = 0;
  country: string = '';
  phone: string = '';
  image: string = '';

  constructor(private api: Apiservice) {}

  btnclick() {
    this.api.getuserAPI().subscribe({
      next: (res: any) => {
        const user = res.results[0];
        this.firstName = user.name.first;
        this.lastName = user.name.last;
        this.email = user.email;
        this.gender = user.gender;
        this.age = user.dob.age;
        this.country = user.location.country;
        this.phone = user.phone;
        this.image = user.picture.large;

        this.istrue = true;
      },
      error: (err: any) => {
        console.log('error in fetching ' + err);
      }
    });
  }
}
