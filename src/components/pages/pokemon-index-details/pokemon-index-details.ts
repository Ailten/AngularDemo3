import { Component, inject, input, signal } from '@angular/core';
import { PokedexDetails } from '../pokedex/pokedex-details/pokedex-details';
import { Pokemon } from '../../services/pokemon';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-pokemon-index-details',
  imports: [PokedexDetails],
  templateUrl: './pokemon-index-details.html',
  styleUrl: './pokemon-index-details.css',
})
export class PokemonIndexDetails {

  // inject service pokemon.
  private readonly _pokemonService = inject(Pokemon);

  // id get from url.
  id = input<number>(1);

  // get observable PokemonDetails (using id).
  pokemonDetailsObs = this._pokemonService.getPokemonDetailsByUrlWithTypeSprite(`${this._pokemonService.getUrl()}pokemon/${this.id()}/`);
  // map observable value on a signal.
  pokemonDetails = toSignal(this.pokemonDetailsObs);

}
