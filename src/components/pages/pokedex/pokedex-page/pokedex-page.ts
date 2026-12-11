import { Component, input, output, signal } from '@angular/core';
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


  idPokemonSelected = signal<number|undefined>(undefined)

  selectAPokemonClick(pkmDetails: PokemonDetails|string){

    // memorise the pokemon clicked.
    if (typeof pkmDetails !== 'string'){
      this.idPokemonSelected.set(pkmDetails.id);
    }

    // call output.
    this.selectAPokemon.emit(pkmDetails);

  }

}
