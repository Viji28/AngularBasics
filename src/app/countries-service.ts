import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CountriesService {
  
  constructor(private http: HttpClient) { }
 
  getCountryDetailToExplore()
  {
    const exploreApiUrl="https://www.apicountries.com/countries"
    return this.http.get(exploreApiUrl);
  }

}
