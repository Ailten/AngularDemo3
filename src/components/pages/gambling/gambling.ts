import { Component, computed, signal } from '@angular/core';
import { GamblingInput } from './gambling-input/gambling-input';
import { GamblinScreen } from './gamblin-screen/gamblin-screen';

@Component({
  selector: 'app-gambling',
  imports: [GamblingInput, GamblinScreen],
  templateUrl: './gambling.html',
  styleUrl: './gambling.css',
})
export class Gambling {

  // characters used for wheel.
  charactersWheel = signal<string[]>([
    '🍒🍋🍇🍒🔔🍉🍋⭐🍒🍇💎🍋🍉🍒🔔🍇🍋7️⃣🍒🍉',  // wheel 1.
    '🍋🍒🔔🍇🍉⭐🍋🍒💎🍇🍒7️⃣🍉🍋🔔🍒🍇⭐🍋🍉',  // wheel 2.
    '🍇🍉🍒🍋⭐🔔🍇🍒🍉💎🍋🍒7️⃣🍇🔔🍉🍋🍒⭐🍇'   // wheel 3.
  ]);
  // how many character on a single wheel.
  lengthWheel = computed<number>(() => this.getLengthAsciiEmoji(this.charactersWheel()[0]) );

  // position of wheel after spinning.
  poolsResults = signal<number[]>([-1, -1, -1]);
  // is wheel still spinning.
  isWheelSpinning = signal(false);

  // function call when user use the input "gambling".
  eventUserSpinWheel(){

    // check if user has money.
    if(this.money() <= 0){
      alert('no more money');
      return;
    }
    this.money.update((v) => v - 1);

    // generate random wheel result.
    let rngs = Array.apply(null, Array(3))  // generate an array length 3.
      .map((_) => {
        return Math.floor(Math.random() * this.lengthWheel());  // generate a random wheel position.
      });

    // debug a line.
    //rngs = [9,18,8];
    // debug a diago.
    //rngs = [0,0,0];
    // debug second diago.
    //rngs = [18,0,2];

    // debug result spin.
    console.log(`rng : ${rngs}\n`+
      `--- : ${rngs.map((n, i) => this.getAsciiEmoji( this.charactersWheel()[i], n ))}\n`+
      `--- : ${rngs.map((n, i) => this.getAsciiEmoji( this.charactersWheel()[i], (n+1) % this.lengthWheel() ))}\n`+
      `--- : ${rngs.map((n, i) => this.getAsciiEmoji( this.charactersWheel()[i], (n+2) % this.lengthWheel() ))}`
    );

    // set to signal.
    this.poolsResults.set(rngs);
  }

  // event when all whell stop spinning.
  wheelEndSpinning(){
    console.log('every wheel END spinning.');

    // verify if pull is scoring.
    this.verifyScoring()
      .then(() => {  // "then" to force wait end execution (wait longer if animation gain money).

        // when verify scoring is end, re-allow to execute another spin.
        this.isWheelSpinning.set(false);

      });
  }

  getAsciiEmoji(str: string, index: number = 0){
    const segmenter = new Intl.Segmenter('fr', {
      granularity: 'grapheme'
    });
    return [...segmenter.segment(str)].map(segment => segment.segment)[index];
  }
  getLengthAsciiEmoji(str: string){
    const segmenter = new Intl.Segmenter('fr', {
      granularity: 'grapheme'
    });
    return [...segmenter.segment(str)].length;
  }

  // ------------> Scoring.

  // array of every gain can be score.
  charactersGains = signal([
    {char: '🍒', gain: 2},
    {char: '🍋', gain: 3},
    {char: '🍉', gain: 4},
    {char: '🍇', gain: 5},
    {char: '🔔', gain: 8},
    {char: '⭐', gain: 12},
    {char: '💎', gain: 25},
    {char: '7️⃣', gain: 50},
  ]);
  // line to check to verify if it's a gain.
  linesGainCheck = signal([
    [0,0,0],  // lines.
    [1,1,1],
    [2,2,2],
    [0,1,2],  // diagonals.
    [2,1,0],
  ]);
  // money own by user.
  money = signal(100);

  // bool for eatch character html (is class high-light, for animation css).
  isHighLight = signal([
    signal( Array.apply(null, Array(this.lengthWheel() + 2)).map(_ => signal(false)) ),
    signal( Array.apply(null, Array(this.lengthWheel() + 2)).map(_ => signal(false)) ),
    signal( Array.apply(null, Array(this.lengthWheel() + 2)).map(_ => signal(false)) ),
  ]);

  async verifyScoring(){
    let isScoring = false;

    // check lines (verify if contain a gain).
    this.linesGainCheck().forEach((lineGain) => {

      // get chars to check (for a line).
      let chars = lineGain.map((indexChar, indexWheel) => {
        let wheelPos = this.poolsResults()[indexWheel];          // get wheel index position (result fo spin).
        let indexCharCheck = wheelPos + indexChar;               // get index of cahr to check (in wheel).
        let indexCharMod = indexCharCheck % this.lengthWheel();  // modulo for overange (last 2 char).
        let char = this.getAsciiEmoji(                           // get character from wheel.
          this.charactersWheel()[indexWheel],
          indexCharMod
        );
        return {                       // return obj, character from wheel and index character in wheel. 
          char: char, 
          indexChar: indexCharCheck,
        };
      });

      // check if chars lines are the same.
      if(chars[0].char === chars[1].char && chars[0].char === chars[2].char){

        // set css animation (character scale).
        chars.forEach((c, i) => {
          this.isHighLight()[i]()[c.indexChar].set(true);  // set class css anime.
          setTimeout(() => {
            this.isHighLight()[i]()[c.indexChar].set(false);  // remove class (end css anime).
          }, 0.4 * 1000);
        });

        // increase money.
        let scoreFind = this.charactersGains().find((scoreRef) => {
          return this.getAsciiEmoji(scoreRef.char, 0) === chars[0].char;
        })
        if(scoreFind != undefined){
          this.money.update((v) => v + scoreFind.gain);  // increase money.

          // debug score made.
          console.log(`Gain !\n`+
            `3 * ${scoreFind.char} => +${scoreFind.gain}`
          );

          isScoring = true;  // note, a line is scoring in this spin.

        }

      }

    });

    // if find a score, wait end anime to allow new spin.
    if(isScoring){

      // force wait (end anime scale character), for allow next spin.
      await new Promise((resolve) => {
        setTimeout(() => {
          resolve(null);
        }, 0.4 * 1000);
      });

    }

  }

}
