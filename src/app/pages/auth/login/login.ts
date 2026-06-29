import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../service/auth_service';
import { Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  standalone: true,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  loginForm: FormGroup;
  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }
  onSubmit(){
    if (this.loginForm.invalid) return;
    this.auth.login(this.loginForm.value).subscribe({
      next: (res) =>{
        //proses menyimpan token dan untuk request endpoint 
        if(isPlatformBrowser(this.platformId) && res?.token){
          localStorage.setItem('token', res.token);
        }
        //sweet alert 
         Swal.fire({
                  title: 'Berhasil!',
                  text: 'Login Sukses',
                  icon: 'success',
                  timer: 1500,
                  showConfirmButton: false,
                }).then(()=> {
                  this.router.navigate(['/dashboard']);
                });
              },
              error: (err)=> {
                const errorMsg = err.error?.message || 
                'Login Gagal, Periksa email/password';
              Swal.fire('Error', errorMsg, 'error');
        }
    });
  }

}
