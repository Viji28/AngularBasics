import { Component, NgModule } from '@angular/core';
import { RouterLink } from "@angular/router";
import { CountriesService } from '../countries-service';
import { NgIf } from '@angular/common';
import { RouterOutlet } from "@angular/router";
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterOutlet, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})


export class NavbarComponent {

  // message: string=""
  show= true
  constructor(private CountriesService: CountriesService) {

  }


  
}
