import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  login(): void {
    console.log('Login acionado');
  }

  loginWithGoogle(): void {
    console.log('Login Google');
  }

  loginWithInstagram(): void {
    console.log('Login Instagram');
  }
}
