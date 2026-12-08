import { httpResource } from '@angular/common/http';
import { computed, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UserLoginService {

  userLog = signal<UserModel|undefined>(undefined);

  isUserLog = computed<boolean>(() => this.userLog() != undefined);

  allUsers = httpResource<UserModel[]>(() => "http://localhost:3000/user");

  tryLog(login: string, password: string){

    let userFind = this.allUsers.value()?.find((u) => u.login === login && u.password === password);

    this.userLog.set(userFind);

  }

  logOut(){

    console.log(this.allUsers.value());

    this.userLog.set(undefined);
  }

}
