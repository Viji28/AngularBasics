import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CountrynamesComponent } from './countrynames.component';

describe('CountryDetailComponent', () => {
  let component: CountrynamesComponent;
  let fixture: ComponentFixture<CountrynamesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CountrynamesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CountrynamesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
