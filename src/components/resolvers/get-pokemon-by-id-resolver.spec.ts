import { TestBed } from '@angular/core/testing';
import { ResolveFn } from '@angular/router';

import { getPokemonByIdResolver } from './get-pokemon-by-id-resolver';

describe('getPokemonByIdResolver', () => {
  const executeResolver: ResolveFn<boolean> = (...resolverParameters) =>
    TestBed.runInInjectionContext(() => getPokemonByIdResolver(...resolverParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeResolver).toBeTruthy();
  });
});
