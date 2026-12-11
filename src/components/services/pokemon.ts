import { HttpClient } from '@angular/common/http';
import { inject, Injectable, WritableSignal } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';
import { firstValueFrom, forkJoin, map, Observable, of, switchMap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Pokemon {

  private readonly _http = inject(HttpClient);
  private readonly _url = `https://pokeapi.co/api/v2/`;
  getUrl() { return this._url; };  // get url.



  // ------> get pages.

  getPokemonsPageDefault(): Observable<PokemonsPage>{
    return this._http.get<PokemonsPage>(`${this._url}pokemon/`);
  }
  getPokemonsPage(pageNum: number=1, quantityByPage: number=20): Observable<PokemonsPage>{

    let offset = (pageNum - 1) * quantityByPage;  // how many pokemon skip.
    let limit = quantityByPage;  // how many pokemon take.

    // ask a specific page.
    return this._http.get<PokemonsPage>(`${this._url}pokemon/?offset=${offset}&limit=${limit}`);

  }
  getPokemonPageByUrl(url: string | null = null): Observable<PokemonsPage | undefined>{

    if(url === null){  // default parameter call default page.
      return this.getPokemonsPageDefault();
    }

    if(!url.startsWith(this._url)){  // when url send is not valid.
      return of(undefined);
    }

    return this._http.get<PokemonsPage>(url);

  }
  getPokemonPageBySignalUrl(signalUrl: WritableSignal<string>): Observable<PokemonsPage | undefined>{
    return toObservable(signalUrl)  // return an observable, updated when the signal send change.
      .pipe(
        switchMap(signalUrl =>
          this.getPokemonPageByUrl(signalUrl)
        )
      )
  }
  getPokemonPageBySignalUrlWithSprites(signalUrl: WritableSignal<string>): Observable<PokemonsPage | undefined>{  // same, with sprite for eatch on page.
    return toObservable(signalUrl)  // return an observable, updated when the signal send change.
      .pipe(
        switchMap(signalUrl =>
          this.getPokemonPageByUrl(signalUrl)
            .pipe(switchMap(pkmPage => {  // map PokemonsPage.

              if(pkmPage === undefined)
                return of(undefined);

              // call get in cascade.
              return forkJoin(pkmPage.results.map(pkmNameUrl =>  // map for eatch PokemonNameUrl.

                // call get.
                this.getPokemonDetailsByUrlWithTypeSprite(pkmNameUrl.url)
                  .pipe(map(pkmnDetails => {  // re-build PokemonNameUrl (with parameter details).
                    let newPkmNameUrl = {...pkmnDetails} as PokemonNameUrl;
                    newPkmNameUrl.details = pkmnDetails;
                    return newPkmNameUrl;
                  }))

              )).pipe(map(pkmNameUrl => {  // re-build PokemonsPage (with PokemonNameUrl).
                let newpkmPage = {...pkmPage} as PokemonsPage;
                newpkmPage.results = pkmNameUrl;
                return newpkmPage;
              }));

            }))
        )
      )
  }


  // ------> get pokemon details.

  getPokemonDetailsById(id: number){
    return this._http.get<PokemonDetails|undefined>(`${this._url}pokemon/${id}/`);
  }
  getPokemonDetailsByUrl(url: string | null = null): Observable<PokemonDetails | undefined>{

    if (
      url === null ||
      !url.startsWith(this._url)
    ){
      return of(undefined);
    }

    return this._http.get<PokemonDetails|undefined>(url);

  }
  getPokemonDetailsByUrlWithTypeSprite(url: string | null = null): Observable<PokemonDetails | undefined>{

    if (
      url === null ||
      !url.startsWith(this._url)
    ){
      return of(undefined);
    }

    return this._http.get<PokemonDetails|undefined>(url)
      .pipe(switchMap(pkmDetails => {  // un-fold PokemonDetails. <A>

        if(pkmDetails === undefined)
          return of(undefined);

        return forkJoin(pkmDetails.types.map(pkmType => {  // un-fold for eatch PokemonType. <B>

          return this.getPokemonTypeDetails(pkmType.type.url)  // get PokemonTypeDetails. <get C/>
            .pipe(map(pkmnTypeDetails => {  // re-fold PokemonType. </B>
              let newpkmType = {...pkmType} as PokemonTypes;
              newpkmType.type.details = pkmnTypeDetails;
              return newpkmType;
            }));

        })).pipe(map((pkmTypes => {  // re-fold PokemonDetails </A>
          let newpkmDetails = {...pkmDetails} as PokemonDetails;
          newpkmDetails.types = pkmTypes;
          return newpkmDetails;
        })));

      }));

  }
  getPokemonDetailsBySignalUrl(signalUrl: WritableSignal<string|undefined>){ // the observable returned is updated when the signal send change.
    return toObservable(signalUrl).pipe(  //  return an observable based on signal send.
      switchMap(url => {
        return this.getPokemonDetailsByUrl(url);
      })
    );
  }


  // ------> get pokemon type détails.

  getPokemonTypeDetails(url: string): Observable<PokemonTypeDetails | undefined>{

    if (
      url === null ||
      !url.startsWith(this._url)
    ){
      return of(undefined);
    }

    return this._http.get<PokemonTypeDetails|undefined>(url);

  }

}
