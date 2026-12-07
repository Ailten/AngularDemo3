import { computed, Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UserLoginService {

  userLog = signal<UserModel|undefined>(undefined);

  isUserLog = computed<boolean>(() => this.userLog() != undefined);

  allUsers = signal<UserModel[]>([
    {
      login: "test1234",
      password: "test1234"
    },
    {
      login: "admin123",
      password: "test1234"
    }
  ]);

  tryLog(login: string, password: string){

    let userFind = this.allUsers().find((u) => u.login === login && u.password === password);

    this.userLog.set(userFind);

  }

  logOut(){
    this.userLog.set(undefined);
  }

}
