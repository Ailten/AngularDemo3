import { Component, output, signal } from '@angular/core';
import { form, FormField, FormRoot, minLength, required } from '@angular/forms/signals';

@Component({
  selector: 'app-create-article-form',
  imports: [FormField, FormRoot],
  templateUrl: './create-article-form.html',
  styleUrl: './create-article-form.css',
})
export class CreateArticleForm {

  // form V3.

  articleModel = signal<ArticleQuantity>({ 
    name: '', 
    price: 1.0,
    quantity: 1,
  });
  articleForm = form(this.articleModel, (model) => {  // constaint (on input form).
    required(model.name, { message: 'nom obligatoire !' });
    minLength(model.name, 3, { message: 'nom minimum 3 charactères !'});
  }, {
    submission: {
      action: async ($event) => {

        // build a new article (based on signal / input html).
        let article: ArticleQuantity = this.articleModel();

        console.log(article);
        // other way to get object submited (by event submit).
        //console.log($event().value());

        // send back to the parent component.
        this.sendArticle.emit(article);

        // reset signal (for input html).
        this.articleModel.set({ 
          name: '', 
          price: 1.0,
          quantity: 1,
        });

        // disable errors (after reset form values, to not print red messages).
        this.articleForm().reset();

      }
    }
  });

  sendArticle = output<ArticleQuantity>();

}
