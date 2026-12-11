import { Component, input } from '@angular/core';
import { PokemonSpan } from '../pokemon-span/pokemon-span';
import { StatsBar } from '../stats-bar/stats-bar';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-pokedex-details',
  imports: [PokemonSpan, StatsBar, JsonPipe],
  templateUrl: './pokedex-details.html',
  styleUrl: './pokedex-details.css',
})
export class PokedexDetails {

  pokemonDetails = input.required<PokemonDetails|undefined>();

}
