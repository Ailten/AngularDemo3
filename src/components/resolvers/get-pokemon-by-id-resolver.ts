import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { Pokemon } from '../services/pokemon';

export const getPokemonByIdResolver: ResolveFn<PokemonDetails|undefined> = (route, state) => {

  // inject service.
  const _pokemonService = inject(Pokemon);

  // get parameter from url.
  const id = Number(route.paramMap.get('id'));

  // vertion by id (without types sprite).
  //let pokemonDetailsObs = _pokemonService.getPokemonDetailsById(id);
  // by url, (with types sprite).
  let pokemonDetailsObs = _pokemonService.getPokemonDetailsByUrlWithTypeSprite(`${_pokemonService.getUrl()}pokemon/${id}/`);

  return pokemonDetailsObs;

};
