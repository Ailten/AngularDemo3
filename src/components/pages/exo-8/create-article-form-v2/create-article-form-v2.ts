import { Component, inject, output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-create-article-form-v2',
  imports: [ReactiveFormsModule],
  templateUrl: './create-article-form-v2.html',
  styleUrl: './create-article-form-v2.css',
})
export class CreateArticleFormV2 {

  // form V2.

  private readonly _formBuilder = inject(FormBuilder);  // inject form builder. (need import ReactiveFormsModule).

  articleForm: FormGroup = this._formBuilder.group({  // make an object to map every input form.
    name: ['', { validators: [Validators.required, Validators.minLength(3)] }],
    price: [1.0, { validators: [Validators.required, Validators.min(1.0)] }],
    quantity: [1, { validators: [Validators.required, Validators.min(1.0)] }],
  });

  sendArticle = output<ArticleQuantity>();

  createArticle($event : SubmitEvent){
    $event.preventDefault();  // cancel reload page html.
    this.articleForm.markAllAsTouched();

    // build a new article (based on form obj values).
    let article: ArticleQuantity = this.articleForm.value as any;

    console.log(article);

    // send back to the parent component.
    this.sendArticle.emit(article);

    // reset form values.
    this.articleForm.setValue({
      name: '',
      price: 1.0,
      quantity: 1
    });

    // reset form (to not print error messages from requirement parameters).
    this.articleForm.reset();

  }

}
