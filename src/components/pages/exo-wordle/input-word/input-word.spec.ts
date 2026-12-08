import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputWord } from './input-word';

describe('InputWord', () => {
  let component: InputWord;
  let fixture: ComponentFixture<InputWord>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InputWord],
    }).compileComponents();

    fixture = TestBed.createComponent(InputWord);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
