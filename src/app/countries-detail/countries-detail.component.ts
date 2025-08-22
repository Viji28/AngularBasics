import { Component } from '@angular/core';
import { CountriesService } from '../countries-service';
import { NavbarComponent } from '../navbar/navbar.component';
import { NgFor } from '@angular/common';


@Component({
  selector: 'app-countries-detail',
  imports: [NgFor],
  templateUrl: './countries-detail.component.html',
  styleUrl: './countries-detail.component.css'
})
export class CountriesDetailComponent {

  message: string = "";
  show = true;  
  
  constructor(private CountriesService: CountriesService) {
   
  }
  
  CountriesExplore = ['India', 'US', 'UK', 'France', 'Canada', 'Brazil'];

//   const CountriesExplore = {
//    {
//     name: "Australia",
//     region: "Oceania",
//     capital: "Canberra",
//     subregion: "Australia and New Zealand",
//     currencies: "Australian dollar"
//   },
//    {
//     item2: "India",
//     region: "Asia",
//     capital: "New Delhi",
//     subregion: "Southern Asia",
//     currencies: "Indian rupee"
//   }
//   {
//     item3: "United States",   
//     region: "Americas",
//     capital: "Washington, D.C.",
//     subregion: "Northern America",
//     currencies: "United States dollar"
//   }
// };

  ngOnInit() {
    console.log('CountryDetailComponent initialized');
   
     this.CountriesService.getCountryDetailToExplore().subscribe((data:any) => {
      this.CountriesExplore = data.map((place:any) => {
        return {
          name: place.name,
          region: place.region,
          subregion: place.subregion,
          capital: place.capital,
          currencies: place.currencies.name,
        }
      })
    })
   }

  
  displayMessage() {
    this.message = "Countries details are displayed here.";
    console.log(this.message);
  }
}
