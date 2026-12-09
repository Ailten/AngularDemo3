import { Component, input, output } from '@angular/core';
import { PokemonSpan } from '../pokemon-span/pokemon-span';

@Component({
  selector: 'app-pokedex-page',
  imports: [PokemonSpan],
  templateUrl: './pokedex-page.html',
  styleUrl: './pokedex-page.css',
})
export class PokedexPage {

  // PokemonsPage send by parent component.
  pokemonsPage = input.required<PokemonsPage>();
  // function call when user select a pokemon.
  selectAPokemon = output<string|PokemonDetails>();
  // function call when user change page.
  changePage = output<string>();

}
