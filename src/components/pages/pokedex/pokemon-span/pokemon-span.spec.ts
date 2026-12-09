import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PokemonSpan } from './pokemon-span';

describe('PokemonSpan', () => {
  let component: PokemonSpan;
  let fixture: ComponentFixture<PokemonSpan>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PokemonSpan],
    }).compileComponents();

    fixture = TestBed.createComponent(PokemonSpan);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
