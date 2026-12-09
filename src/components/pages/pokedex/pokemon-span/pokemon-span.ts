import { Component, input } from '@angular/core';

@Component({
  selector: 'app-pokemon-span',
  imports: [],
  templateUrl: './pokemon-span.html',
  styleUrl: './pokemon-span.css',
})
export class PokemonSpan {

  text = input.required<string>();

}
