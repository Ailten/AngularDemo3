import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateArticleFormV2 } from './create-article-form-v2';

describe('CreateArticleFormV2', () => {
  let component: CreateArticleFormV2;
  let fixture: ComponentFixture<CreateArticleFormV2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateArticleFormV2],
    }).compileComponents();

    fixture = TestBed.createComponent(CreateArticleFormV2);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
