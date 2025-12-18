import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor() {}

  login(email: string, password: string) {
    console.log('Login:', email);
  }

  loginWithGoogle() {
    console.log('Google OAuth');
  }

  loginWithInstagram() {
    console.log('Instagram OAuth');
  }
}
