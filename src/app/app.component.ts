import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductService } from './product.service';
import { JsonPipe, NgForOf } from '@angular/common';
import { CountryService } from './country/country.service';
import { NgIf } from '@angular/common';
import { NavbarComponent } from './navbar/navbar.component';
import { CountriesDetailComponent } from "./countries-detail/countries-detail.component";
import { HomeComponent } from './home/home.component';
import { CountrynamesComponent } from './countrynames/countrynames.component';
import { FormComponent } from './form/form.component';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrls: ['./app.css'],
  imports: [RouterOutlet, NgForOf, JsonPipe, NgIf, NavbarComponent]
})

export class App implements OnInit {
 
  // message: string = "";
  
  apiData: any;
  countryDetails: any;

  // Inject service here
  //constructor(private product: Product) {}
  constructor(private productService: ProductService,
    private CountryService: CountryService
  )
  {
 
  }
 
  // ngOnInit(): void {
  //  this.message = this.product.getMessage();
  //}
  

  ngOnInit() {
    this.productService.getproductlist().subscribe((data:any)=>
      {
      this.apiData = data.map((item:any) => {
        return {
          name: item.name,
          id: item.id,
          email: item.email
        };
      })
    })
  }

    getCountryDetails() {
     this.CountryService.getCountryDetails().subscribe((items:any) => {
      this.countryDetails = items.map((country:any) => {
        // console.log('Country Details:', this.countryDetails);
        return {
          name: country.name.common,
          region: country.region,
          subregion: country.subregion,
          capital: country.capital,
          currencies: country.currencies.name,
          languages: country.languages,
          continents: country.continents,
          flag: country.flags.alt
        }
      })
    })
   }
  

  // onButtonClick() {
  //     alert('Clicked the Button!');
  // }

  protected readonly title = signal('mypay');
  show = true;
  books = ['Angular', 'React', 'Vue', 'Js'];

  
}