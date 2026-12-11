import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PokemonIndexDetailsV2 } from './pokemon-index-details-v2';

describe('PokemonIndexDetailsV2', () => {
  let component: PokemonIndexDetailsV2;
  let fixture: ComponentFixture<PokemonIndexDetailsV2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PokemonIndexDetailsV2],
    }).compileComponents();

    fixture = TestBed.createComponent(PokemonIndexDetailsV2);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
