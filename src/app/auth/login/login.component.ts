import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { AuthService } from '../../core/services/auth.service';
// import { UserService } from '../../core/services/user.service';

import { LoginRequest } from '../interfaces/auth.interfaces';
import { RegisterRequest } from '../interfaces/user.interface';

import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { PasswordModule } from 'primeng/password';
import { DialogModule } from 'primeng/dialog';   // ⬅️ mantenemos el modal
import { UserRole } from '../../core/models/role.enum';
// ❌ Elimina DropdownModule porque ya no hay selector de rol

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ToastModule,
    InputTextModule,
    ButtonModule,
    PasswordModule,
    DialogModule
  ],
  providers: [MessageService],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  form: FormGroup;
  registerForm: FormGroup;
  registerVisible = false;

  baseClass = 'login';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      password: ['', Validators.required]
    });

    this.registerForm = this.fb.group({
      nombre: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    const credentials: LoginRequest = this.form.value;

    this.authService.login(credentials).subscribe({
      next: () => {
        this.messageService.add({ severity: 'success', summary: 'Login exitoso', detail: 'Bienvenido' });
        this.router.navigate(['/main/products']);
      },
      error: () => {
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Credenciales inválidas' });
      }
    });
  }

  openRegister(): void {
    this.registerVisible = true;
  }

  closeRegister(): void {
    this.registerVisible = false;
    this.registerForm.reset();
  }

  submitRegister(): void {
    if (this.registerForm.invalid) return;
    const base = this.registerForm.value;
    const payload: RegisterRequest = { ...base, role: UserRole.Proveedor };

    this.authService.register(payload).subscribe({
      next: () => {
        this.messageService.add({ severity: 'success', summary: 'Usuario creado', detail: 'Ya puedes iniciar sesión' });
        this.closeRegister();
        this.form.patchValue({ nombre: base.nombre });
      },
      error: (err) => {
        const msg =
          err?.status === 401 || err?.status === 403
            ? 'No tienes permisos para registrar usuarios.'
            : 'No se pudo registrar el usuario.';
        this.messageService.add({ severity: 'error', summary: 'Registro', detail: msg });
      }
    });
  }
}
