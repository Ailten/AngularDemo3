import { HttpClient, httpResource } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserLoginService {

  private readonly _url = 'http://localhost:3000/user';

  userLog = signal<UserModel|undefined>(undefined);

  isUserLog = computed<boolean>(() => this.userLog() != undefined);

  // get a signal httpRessource with all users (get from db).
  //allUsers = httpResource<UserModel[]>(() => this._url);

  tryLog(login: string, password: string){

    // old method (with a list of all user stock in service).
    //let userFind = this.allUsers.value()?.find((u) => u.login === login && u.password === password);

    this.getUserByLoginPassword(login, password)
      .subscribe((data) => {

        // in case, user not found in json.
        if(data === null){
          alert('login or password incorect.');
          return;
        }

        this.userLog.set(data as UserModel);
      })
    
  }

  logOut(){
    this.userLog.set(undefined);
  }

  // ---->

  private readonly _http = inject(HttpClient);

  createUser(newUser: UserModel): Observable<UserModel>{
    return this._http.post<UserModel>(this._url, newUser);
  }

  getUserByLoginPassword(login: string, password: string): Observable<UserModel | null>{
    return this._http.get<UserModel | null>(this._url + '?'+
      `login=${login}` + '&'+
      `password=${password}`
    );
  }

}
