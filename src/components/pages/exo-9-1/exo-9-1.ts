import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserLoginService } from '../../services/user-login-service';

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

}
