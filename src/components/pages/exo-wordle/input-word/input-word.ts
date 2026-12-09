import { Component, inject, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Words } from '../../../services/words';

@Component({
  selector: 'app-input-word',
  imports: [FormsModule],
  templateUrl: './input-word.html',
  styleUrl: './input-word.css',
})
export class InputWord {

  private readonly _wordService = inject(Words);

  word = signal('');

  sendWord = output<string>();

  async validateWord(){

    // get word from signal.
    let w = this.word();

    // sanitise (lowercase + replace char axent).
    w = this._wordService.sanitizeWord(w);

    // if it fail the patern (6 characters alphabetic).
    if(!/^[a-z]{6}$/.test(w)){
      this.invalidWord();
      return;
    }

    // check if word is valid.
    let wordGet = await this._wordService.getByName(w);  // can't comparat word in db.json (.json contains special char).
    if(wordGet === null){
      console.log(`${w} is not in dj.json`);
      //this.invalidWord();
      //return;
    }

    // reset word input.
    this.word.set('');

    // send.
    this.sendWord.emit(w);

  }

  // ------> invalid input.

  isError = signal(false);

  invalidWord(){
    this.isError.set(true);
    setTimeout(() => this.isError.set(false), 1000);
  }

}
