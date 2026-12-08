import { UpperCasePipe } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-line-word',
  imports: [UpperCasePipe],
  templateUrl: './line-word.html',
  styleUrl: './line-word.css',
})
export class LineWord {

  wordLine = input.required<WordLine>();

}
