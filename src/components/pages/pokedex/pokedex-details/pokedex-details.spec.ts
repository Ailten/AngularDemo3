import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PokedexDetails } from './pokedex-details';

describe('PokedexDetails', () => {
  let component: PokedexDetails;
  let fixture: ComponentFixture<PokedexDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PokedexDetails],
    }).compileComponents();

    fixture = TestBed.createComponent(PokedexDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
