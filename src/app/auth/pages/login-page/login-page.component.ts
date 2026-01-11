import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from "@angular/router";

import { FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import { AlertLabel } from "@auth/components/alert-label/alert-label.component";
import { AuthService } from '@auth/services/auth.service';

@Component({
  selector: 'app-login-page',
  imports: [RouterLink, ReactiveFormsModule, AlertLabel],
  templateUrl: './login-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginPage {

  public fb = inject(FormBuilder);
  public router = inject(Router);
  private authService = inject(AuthService);

  hasError = signal(false);
  isPosting = signal(false);

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email ]],
    password: ['', [Validators.minLength(6)]],
  });

  timeOutError() {
    setTimeout( () => {
      this.hasError.set(false);
    }, 2000);
  }

  onSubmit() {

    if ( this.loginForm.invalid ) {
      this.hasError.set(true)
      this.timeOutError()
      return;
    }

    const { email = '', password = '' } = this.loginForm.value;

    this.authService.login( email!, password! ).subscribe( (isAuthenticated) => {

      if ( isAuthenticated ) {
        this.router.navigateByUrl('/')
        return;
      }

      this.hasError.set(true);
      this.timeOutError();
    })
  }

}
