import { Component, inject, input, OnInit } from '@angular/core';
import { PokedexDetails } from '../pokedex/pokedex-details/pokedex-details';
import { Observable } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-pokemon-index-details-v2',
  imports: [PokedexDetails],
  templateUrl: './pokemon-index-details-v2.html',
  styleUrl: './pokemon-index-details-v2.css',
})
export class PokemonIndexDetailsV2 implements OnInit {

  // same, with resolver.

  // model get from resolver.
  pokemonDetails!: PokemonDetails;

  // need to use element send from resolver.
  private route = inject(ActivatedRoute);
  ngOnInit(): void {
    this.pokemonDetails = this.route.snapshot.data['pokemonDetails'];
  }

}
