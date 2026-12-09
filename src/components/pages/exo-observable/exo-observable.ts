import { Component, inject, OnDestroy, resource, signal } from '@angular/core';
import { Words } from '../../services/words';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { AsyncPipe } from '@angular/common';
import { firstValueFrom, Observable, switchMap } from 'rxjs';
import { HttpClient, httpResource } from '@angular/common/http';

@Component({
  selector: 'app-exo-observable',
  standalone: true,  // need to use AsyncPipe.
  imports: [AsyncPipe],  // need AsyncPipe to use "| async".
  templateUrl: './exo-observable.html',
  styleUrl: './exo-observable.css',
})
export class ExoObservable {

  // inject a service.
  private readonly _word = inject(Words);

  // get observable from service function. (flux of data async).
  wordsObs = this._word.getAllWordObservable();

  // cast observable into a signal.
  words = toSignal(
    this.wordsObs, 
    {initialValue: []}  // default value when no data already get.
  );

  // signal (set in another function).
  wordsC = signal<Word[]>([]);
  askCallC(){  // when call, set value to signal.
    this._word.getAllWordObservable()
      .subscribe((data) => {  // when flux of observable send data, set it to signal.
        this.wordsC.set(data);
      });
    // no need to unsubscribe on this case, it make automatically.
  }

  // signal (await the value from the observable, need function async).
  wordsD = signal<Word[]>([]);
  async askCallD(){  // when call, get value (wait for data to arive), then stock it in variable.
    let words = await firstValueFrom(
      this._word.getAllWordObservable()
    );
    this.wordsD.set(words);  // then stock it to signal.
  }

  // observable can be re-call with a parameter signal url.
  private readonly _http = inject(HttpClient);
  isRefreshE = signal(false);  // signal use as parameter for refresh http call.
  wordsEObs = toObservable(this.isRefreshE)  // obervable (who's refresh when signal parameter change).
    .pipe(
      switchMap(paramIsRefreshE => 
        paramIsRefreshE?
        this._http.get<Word[]>(`http://localhost:3000/words`):
        this._http.get<Word[]>(`http://localhost:3000/words?name=nothing`)  // just to see the refresh action.
      )
    );
  refreshE(){
    this.isRefreshE.update(b => !b);  // edit signal, to refresh http call observable.
  }
  // can be toSignal(toObservable(...))  // to get directly a signal at end.

  // with ressource.
  isRefreshF = signal(false);  // signal use as parameter for refresh http call.
  wordsFRessource = resource({
    params: () => ({ isRefresh: this.isRefreshF() }),  // parameters (use signal to refresh auto).
    loader: ({ params }) => {  // need return a promise (like fetch).

      return fetch(`http://localhost:3000/words`)  // make http call (raw JS).
        .then((r) => r.json())  // get json data (when success).
        .then((data) => {  // return the data.
          return data;
        });
        
    }
  });
  refreshF(){
    this.isRefreshF.update(b => !b);
  }

  // http HttpRessource.
  isRefreshG = signal(false);
  wordsGHttpRessource = httpResource<Word[]>(() =>
    `http://localhost:3000/words${(this.isRefreshG()? '': '')}`
  );
  refreshG(){
    this.isRefreshG.update(b => !b);
  }
  


  // ---->


  // need to unsubscribe, only on case we open a subscription and not free it automatically (like in interval, timer, etc...)
  // when we open it, and use it in futur (async), then it stay open on a long time period (waiting for another data to arive, or be ask).
  //ngOnDestroy() { this.sub.unsubscribe(); }

}
