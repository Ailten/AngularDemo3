import { Component, input } from '@angular/core';
import { PokemonSpan } from '../pokemon-span/pokemon-span';
import { StatsBar } from '../stats-bar/stats-bar';

@Component({
  selector: 'app-pokedex-details',
  imports: [PokemonSpan, StatsBar],
  templateUrl: './pokedex-details.html',
  styleUrl: './pokedex-details.css',
})
export class PokedexDetails {

  pokemonDetails = input.required<PokemonDetails|undefined>();

}
