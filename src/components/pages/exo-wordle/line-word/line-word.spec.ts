import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LineWord } from './line-word';

describe('LineWord', () => {
  let component: LineWord;
  let fixture: ComponentFixture<LineWord>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LineWord],
    }).compileComponents();

    fixture = TestBed.createComponent(LineWord);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
