import { Component, input } from '@angular/core';
import { PokemonSpan } from '../pokemon-span/pokemon-span';

@Component({
  selector: 'app-pokedex-details',
  imports: [PokemonSpan],
  templateUrl: './pokedex-details.html',
  styleUrl: './pokedex-details.css',
})
export class PokedexDetails {

  pokemonDetails = input.required<PokemonDetails|undefined>();

}
