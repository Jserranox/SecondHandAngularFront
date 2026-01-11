
import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';

import { environment } from '../../../environments/environment';

import { User } from '@auth/interfaces/user.interface';
import { AuthResponse } from '@auth/interfaces/auth-response.interface';

import { catchError, map, Observable, of, tap } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';

type AuthStatus = 'checking' | 'authenticated' | 'not-authenticated';
const baseUrl = environment.BaseUrl;

@Injectable({providedIn: 'root'})
export class AuthService {

  private _authStatus = signal<AuthStatus>('checking');
  private _user = signal<User|null>(null);
  private _token = signal<string|null>(localStorage.getItem('token'))

  private http = inject(HttpClient);

  checkStatusResource = rxResource({
    stream: () => this.checkAuthStatus(),
  })

  authStatus = computed<AuthStatus>(() => {

    if ( this._authStatus() === 'checking' ) return 'checking';

    if( this._user() ) {
      return 'authenticated';
    }

    return 'not-authenticated';
  });

  user = computed(() => this._user() );
  token = computed(() => this._token() );
  isAdmin = computed(() => this._user()?.roles.includes('admin') ?? false );

  login(email: string, pasword: string ):Observable<boolean> {

    return this.http.post<AuthResponse>(`${ baseUrl }/auth/login`, {
      email: email,
      password: pasword,
    })
    .pipe(
      map( resp => this.handleAuthSuccess(resp) ),
      catchError( (error: any) => this.handleAuthError(error) )
    );

  };

  register(email: string, password: string, fullName: string ):Observable<boolean> {

    return this.http.post<AuthResponse>(`${ baseUrl }/auth/register`, {
      email: email,
      password: password,
      fullName: fullName,
    })
    .pipe(
      map( resp => this.handleAuthSuccess(resp ) ),
      catchError(( error: any) => this.handleAuthError(error) )
    );
  };

  checkAuthStatus():Observable<boolean> {

    const token = localStorage.getItem('token');

    if ( !token ) {
      this.logOut();
      return of(false);
    }

    return this.http.get<AuthResponse>(`${ baseUrl }/auth/check-status`)
    .pipe(
      map( resp => this.handleAuthSuccess(resp) ),
      catchError( ( error: any ) => this.handleAuthError( error ))
    )
  };

  logOut() {
    this._user.set(null);
    this._token.set(null);
    this._authStatus.set('not-authenticated');

    localStorage.removeItem('token');
  }

  private handleAuthSuccess({ user, token }: AuthResponse ) {
    this._user.set(user);
    this._token.set(token);
    this._authStatus.set('authenticated');

    localStorage.setItem('token', token);

    return true;
  }

  private handleAuthError( error: any ) {
   this.logOut();
   return of(false);
  }

}
