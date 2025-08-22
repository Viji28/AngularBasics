import { Routes, RouterModule, RouterOutlet } from '@angular/router';

import { HomeComponent } from '../app/home/home.component';
import { CountriesDetailComponent } from '../app/countries-detail/countries-detail.component';
import { CountrynamesComponent } from './countrynames/countrynames.component';
import { NgModule } from '@angular/core';
import { FormComponent } from './form/form.component';
import { FormValidationComponent } from './form-validation/form-validation.component';

export const routes: Routes = [
  {
    path:'',
    redirectTo: '/home',
    pathMatch: 'full'
  },
  {  
    path: 'home', 
    component: HomeComponent,
    title: 'Home'
  },
  {
    path: 'countries',
    component: CountriesDetailComponent,
    title: 'Countries Details'
  },
  {
    path:'country',
    component: CountrynamesComponent,
    title: 'Country Details'
  },
  {
    path:'form',
    component: FormComponent,
    title: 'form'
  },
   {
    path:'signup',
    component: FormValidationComponent,
    title: 'Sign Up'
  }


]


@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})

export class AppRoutingModule { 
    static components = [HomeComponent, CountriesDetailComponent, CountrynamesComponent, FormComponent, FormValidationComponent];

}
