import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CountryService {
  
    
  constructor(private http: HttpClient) { }
 
  getCountryDetails()
  {
    const countryUrl="https://restcountries.com/v3.1/independent?status=true"
    return this.http.get(countryUrl);
  }

}
