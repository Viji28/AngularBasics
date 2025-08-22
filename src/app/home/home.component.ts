import { Component } from '@angular/core';
import { CountriesService } from '../countries-service';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [NgIf],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  // message: string="";
  show= true;
  constructor(private CountriesService: CountriesService) {
    
   }

  ngOnInit() {
    console.log('Home component initialized');
  }

}
