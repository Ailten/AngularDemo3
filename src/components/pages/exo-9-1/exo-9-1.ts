import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserLoginService } from '../../services/user-login-service';
import { HttpResponse } from '@angular/common/http';

@Component({
  selector: 'app-exo-9-1',
  imports: [FormsModule],
  templateUrl: './exo-9-1.html',
  styleUrl: './exo-9-1.css',
})
export class Exo91 {

  private readonly _userLoginService = inject(UserLoginService);
  userLog = computed(() => this._userLoginService.userLog());
  isUserLog = computed(() => this._userLoginService.isUserLog());
  //allUsers = computed<UserModel[]>(() => this._userLoginService.allUsers.value() ?? []);

  login = signal('');
  password = signal('');

  submitLoginUser($event : SubmitEvent){
    $event.preventDefault();

    console.log({
      login: this.login(),
      password: this.password()
    });

    // log user, and stock in service.
    this._userLoginService.tryLog(this.login(), this.password());

  }

  logOut(){
    this._userLoginService.logOut();
  }

  // ------>

  loginCreateUser = signal('');
  passwordCreateUser = signal('');

  submitCreateUser($event: SubmitEvent){
    $event.preventDefault();

    let newUser: UserModel = {
      login: this.loginCreateUser(),
      password: this.passwordCreateUser()
    }

    // reset signal value (and input / form).
    this.loginCreateUser.set('');
    this.passwordCreateUser.set('');

    // add in signal httpRessource. 
    //this._userLoginService.allUsers.update((u) => [...u??[], newUser])

    this._userLoginService.createUser(newUser)
      .subscribe((data) => {
        this._userLoginService.userLog.set(data);
      });
  }

}
