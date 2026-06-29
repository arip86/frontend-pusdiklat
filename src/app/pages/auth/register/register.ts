import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../service/auth_service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  standalone: true,
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  registerForm: FormGroup;
  isSubmitting = false;   // [BARU] cegah double-submit / spam tombol

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
  ) {
    this.registerForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
    }, { validators: this.passwordMatchValidator });
  }

  private passwordMatchValidator(group: AbstractControl): ValidationErrors | null {
    const pass = group.get('password')?.value;
    const confirm = group.get('confirmPassword')?.value;
    return pass === confirm ? null : { passwordMismatch: true };
  }

  onRegister() {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();   // [BARU] tampilkan error di tiap field, bukan cuma popup
      const msg = this.registerForm.errors?.['passwordMismatch']
        ? 'Password tidak cocok'
        : 'Lengkapi semua field dengan benar';
      Swal.fire('Error', msg, 'error');
      return;
    }

    const { firstName, lastName, email, password } = this.registerForm.value;
    const payload = {
      name: `${firstName} ${lastName}`.trim(),
      email,
      password,
      role: 'staff',
    };

    this.isSubmitting = true; // [BARU]
    this.auth.register(payload).subscribe({
      next: () => {
        this.isSubmitting = false; // [BARU]
        Swal.fire({
          title: 'Berhasil!',
          text: 'Register Sukses',
          icon: 'success',
          timer: 1500,
          showConfirmButton: false,
        }).then(() => this.router.navigate(['/login']));
      },
      error: (err) => {
        this.isSubmitting = false; // [BARU]
        console.error('REGISTER ERROR:', err);   // [BARU] lihat penyebab asli di console browser

        // [UBAH] Surface pesan paling informatif, bukan lagi generik
        const msg =
          err.status === 0
            ? 'Tidak bisa terhubung ke server (server mati? CORS? URL salah?)'
            : err.error?.message
              || err.error?.errors
              || `Register gagal (status ${err.status})`;

        Swal.fire('Error', msg, 'error');
      }
    });
  }
}