import { Component, inject, signal } from '@angular/core';
import { InputWord } from './input-word/input-word';
import { Words } from '../../services/words';
import { LineWord } from './line-word/line-word';
import { toSignal } from '@angular/core/rxjs-interop';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-exo-wordle',
  imports: [InputWord, LineWord],
  templateUrl: './exo-wordle.html',
  styleUrl: './exo-wordle.css',
})
export class ExoWordle {

  private readonly _wordsService = inject(Words);

  // word to guess.
  wordToGuess = signal<string>('');

  // words already try.
  wordsTry = signal<WordLine[]>([]);

  subscribe: Subscription|null = null;

  constructor(){
    this.newGame();
  }

  // when a word is send by component (input word).
  tryAWord($event: string){

    // copy word to guess.
    let wordToGuessCopy = this.wordToGuess();

    function removeCharFromCopy(wordCopy: string, index: number): string{
      return wordCopy.substring(0, index) + '_' +
        wordCopy.substring(index+1);
    }

    // --->

    // build a WordLine based on string submit.
    let newWordTry: WordLine = {
      name: $event,
      chars: $event
        .split('')  // cast string in array.
        .map((char) => {  // cast all char in obj CharWordColor.
          return {
            char: char, 
            color: 'white'  // default color.
          }
        })
    };

    // find the right char at right position.
    newWordTry.chars.forEach((char, index) => {
      if(wordToGuessCopy[index] === char.char){
        char.color = 'green';
        removeCharFromCopy(wordToGuessCopy, index);
      }
    });

    // find the right char at the wrong position.
    newWordTry.chars.forEach((char) => {
      if(char.color === 'green')
        return;
      let indexMatch = wordToGuessCopy.indexOf(char.char);
      if(indexMatch != -1){
        char.color = 'orange';
        removeCharFromCopy(wordToGuessCopy, indexMatch);
      }
    });

    // push new line.
    this.wordsTry.update((w) => [...w, newWordTry]);

    // check win.
    let isWin = newWordTry.chars
      .map((c) => c.color === 'green')
      .filter((b) => !b)
      .length === 0;
    if(isWin){
      alert('mot trouvé !');
    }

  }

  newGame(){

    // set a random word to guess.
    this._wordsService.getARandomWord()
      .then(async (data) => {
        data = this._wordsService.sanitizeWord(data);
        this.wordToGuess.set(data);
      });

    // reset try.
    this.wordsTry.set([]);

  }

}
