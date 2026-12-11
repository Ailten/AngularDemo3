import { Component, effect, inject, signal, WritableSignal } from '@angular/core';
import { Pokemon } from '../../services/pokemon';
import { toSignal } from '@angular/core/rxjs-interop';
import { PokemonSpan } from './pokemon-span/pokemon-span';
import { PokedexPage } from './pokedex-page/pokedex-page';
import { PokedexDetails } from './pokedex-details/pokedex-details';
import { firstValueFrom, forkJoin, map, switchMap } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-pokedex',
  imports: [PokemonSpan, PokedexPage, PokedexDetails],
  templateUrl: './pokedex.html',
  styleUrl: './pokedex.css',
})
export class Pokedex {

  // inject service pokemon.
  private readonly _pokemonService = inject(Pokemon);


  // signal for the url page (by default, use default url API, so default page 1).
  urlPage = signal<string>(`${this._pokemonService.getUrl()}pokemon/?offset=0&limit=12`);
  // get observable PokemonsPage (using a signal as parameter url, so the observable can be re-call automatically by editing url signal).
  pokemonsPageObs = this._pokemonService.getPokemonPageBySignalUrlWithSprites(this.urlPage);  // TODO: add sprite to eatch pokemon on pages.
  // map observable value on a signal.
  pokemonsPage = toSignal(this.pokemonsPageObs);


  // pokemon selected.
  pokemonDetails = signal<PokemonDetails|undefined>(undefined);
  // function to change the url signal.
  async selectAPokemonByUrl($event: string|PokemonDetails){

    // get from url.
    if(typeof $event === 'string'){
      this._pokemonService.getPokemonDetailsByUrl($event)
        .subscribe(pkmDetail => {
          this.pokemonDetails.set(pkmDetail);
        });
      return;
    }

    // if get the right object.
    this.pokemonDetails.set($event);

  }
  // function to change page.
  changePage($event: string){
    this.urlPage.set($event);
  }

}
