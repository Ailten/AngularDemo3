import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PokemonIndexDetails } from './pokemon-index-details';

describe('PokemonIndexDetails', () => {
  let component: PokemonIndexDetails;
  let fixture: ComponentFixture<PokemonIndexDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PokemonIndexDetails],
    }).compileComponents();

    fixture = TestBed.createComponent(PokemonIndexDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
