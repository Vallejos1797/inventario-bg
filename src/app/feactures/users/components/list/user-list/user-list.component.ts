import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { ConfirmationService, MessageService } from 'primeng/api';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { DropdownModule } from 'primeng/dropdown';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../../services/user.service';

export interface UserRow {
  id: number;
  nombre: string;
  email: string;
  rolId: number;
}

enum Roles {
  Administrador = 1,
  Proveedor = 2,
  Comprador = 3,
}

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [
    CommonModule,
    TableModule,
    ButtonModule,
    ConfirmDialogModule,
    ToastModule,
    DialogModule,
    InputTextModule,
    DropdownModule,
    ReactiveFormsModule
  ],
  providers: [ConfirmationService, MessageService],
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss']
})
export class UserListComponent implements OnInit {
  baseClass = 'user';

  users: UserRow[] = [];
  loading = true;

  formVisible = false;
  saving = false;
  editing = false;
  editingUser: UserRow | null = null;

  form!: FormGroup;

  roleOptions = [
    { label: 'Administrador', value: Roles.Administrador },
    { label: 'Proveedor',    value: Roles.Proveedor },
    { label: 'Comprador',    value: Roles.Comprador },
  ];

  constructor(
    private api: UserService,
    private fb: FormBuilder,
    private confirm: ConfirmationService,
    private msg: MessageService
  ) {
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: [''],                 // solo se usa en creación
      rolId: [Roles.Proveedor, Validators.required]
    });
  }

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.api.getAll().subscribe({
      next: (rows) => { this.users = rows; this.loading = false; },
      error: () => {
        this.loading = false;
        this.msg.add({ severity: 'error', summary: 'Error', detail: 'No se pudieron cargar los usuarios' });
      }
    });
  }

  roleName(id: number): string {
    switch (id) {
      case Roles.Administrador: return 'Administrador';
      case Roles.Comprador:    return 'Comprador';
      case Roles.Proveedor:    return 'Proveedor';
      default:                 return '-';
    }
  }

  openForm(user?: UserRow): void {
    this.editing = !!user;
    this.editingUser = user ? { ...user } : null;
    this.form.reset({
      nombre: user?.nombre ?? '',
      email: user?.email ?? '',
      password: '',
      rolId: user?.rolId ?? Roles.Proveedor
    });
    this.formVisible = true;
  }

  onCloseForm(): void {
    this.formVisible = false;
    this.editing = false;
    this.editingUser = null;
    this.form.reset({
      nombre: '',
      email: '',
      password: '',
      rolId: Roles.Proveedor
    });
  }

  submit(): void {
    if (this.form.invalid) return;
    this.saving = true;

    if (this.editing && this.editingUser) {
      // PUT /api/Usuario/actualizar  -> passwordHash siempre vacío
      const payload = {
        id: this.editingUser.id,
        nombre: this.form.value.nombre,
        email: this.form.value.email,
        passwordHash: '',                 // <- requerido vacío
        rolId: this.form.value.rolId
      };
      this.api.update(payload).subscribe({
        next: () => {
          this.msg.add({ severity: 'success', summary: 'Actualizado', detail: 'Usuario actualizado' });
          this.saving = false;
          this.onCloseForm();
          this.load();
        },
        error: () => {
          this.saving = false;
          this.msg.add({ severity: 'error', summary: 'Error', detail: 'No se pudo actualizar el usuario' });
        }
      });

    } else {
      // POST /api/Usuario/crear
      const payload = {
        nombre: this.form.value.nombre,
        email: this.form.value.email,
        passwordHash: this.form.value.password || '',
        rolId: this.form.value.rolId
      };
      this.api.create(payload).subscribe({
        next: () => {
          this.msg.add({ severity: 'success', summary: 'Creado', detail: 'Usuario creado' });
          this.saving = false;
          this.onCloseForm();
          this.load();
        },
        error: () => {
          this.saving = false;
          this.msg.add({ severity: 'error', summary: 'Error', detail: 'No se pudo crear el usuario' });
        }
      });
    }
  }

  delete(id: number): void {
    this.confirm.confirm({
      message: '¿Estás seguro de eliminar este usuario?',
      acceptLabel: 'Sí',
      rejectLabel: 'No',
      accept: () => {
        this.api.delete(id).subscribe({
          next: () => {
            this.msg.add({ severity: 'success', summary: 'Eliminado', detail: 'Usuario eliminado' });
            this.load();
          },
          error: () => this.msg.add({ severity: 'error', summary: 'Error', detail: 'No se pudo eliminar el usuario' })
        });
      }
    });
  }
}
