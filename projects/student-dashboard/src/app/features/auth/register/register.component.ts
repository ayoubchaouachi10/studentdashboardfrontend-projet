import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['../auth.styles.css']
})
export class RegisterComponent {
  loading = false;
  error = '';
  success = '';

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
    confirmPassword: ['', [Validators.required]],
  });

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {}

  onSubmit() {
    if (this.form.invalid) return;

    const { email, password, confirmPassword } = this.form.value;
    if (password !== confirmPassword) {
      this.error = 'Les mots de passe ne correspondent pas';
      return;
    }

    this.loading = true;
    this.error = '';
    this.success = '';
this.auth.register(email!, password!).subscribe({
  next: (msg: string) => {
    this.loading = false;
    this.success = msg || 'Compte créé, vous pouvez vous connecter.';
    this.error = '';
    // Optionally redirect:
    // this.router.navigate(['/login']);
  },
  error: (err: any) => {
    this.loading = false;
    this.success = '';
    this.error = err.error || err.message || 'Erreur lors de la création du compte';
  },
});

  }
}
