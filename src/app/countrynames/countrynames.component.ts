import { Component } from '@angular/core';
import { CountriesService } from '../countries-service';
import { NgFor } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar.component';

@Component({
  selector: 'app-countrynames-detail',
  imports: [NgFor],
  templateUrl: './countrynames.component.html',
  styleUrl: './countrynames.component.css'
})
export class CountrynamesComponent {

checks: any;
// ischecked: boolean = false;

constructor(private CountriesService: CountriesService) { }
  
         
  // onCheckChange() {
  //   console.log('Checkbox changed:', this.ischecked);
  // }

  countryPlaces = ['India', 'US', 'UK', 'France', 'Canada', 'Brazil'];

  ngOnInit() {
    this.CountriesService.getCountryDetailToExplore().subscribe((data: any) => {
      this.checks = data.map((explore: any) => {
        return {
         name: explore.name,
         region: explore.region,
        };
      }); 
  })
 }

}
