import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '@auth/services/auth.service';
import { AlertLabel } from "@auth/components/alert-label/alert-label.component";

@Component({
  selector: 'app-register-page',
  imports: [RouterLink ,ReactiveFormsModule, AlertLabel],
  templateUrl: './register-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegisterPage {

  fb = inject(FormBuilder);
  authService = inject(AuthService);
  router = inject(Router);

  hasError = signal(false);
  isPosting = signal(false);

  registerForm = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(1) ] ],
    email: ['', [Validators.required, Validators.email ] ],
    password: ['', [Validators.required, Validators.minLength(6) ] ],
  });

  timeOutError() {
    setTimeout( () => {
      this.hasError.set(false);
    }, 2000);
  }

  onSubmit() {

    if ( this.registerForm.invalid ) {
      this.hasError.set(true);
      this.timeOutError()
      return;
    }

    const { email = '', password = '', fullName = '' } = this.registerForm.value;

    this.authService.register( email!, password!, fullName! ).subscribe( (isAuthenticated) => {

      if ( isAuthenticated ) {
        this.router.navigateByUrl('/');
        return;
      }

      this.hasError.set(true);
      this.timeOutError();

    })

  }

}
