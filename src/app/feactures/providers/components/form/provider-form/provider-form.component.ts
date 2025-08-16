import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';

export interface Provider {
  id: number;
  nombre: string;
  contacto: string;
  telefono: string;
}

@Component({
  selector: 'app-provider-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, DialogModule, InputTextModule, ButtonModule],
  templateUrl: './provider-form.component.html',
  styleUrls: ['./provider-form.component.scss']
})
export class ProviderFormComponent implements OnChanges {
  @Input() visible = false;
  @Input() provider: Provider | null = null;

  @Output() save = new EventEmitter<Omit<Provider, 'id'>>();
  @Output() close = new EventEmitter<void>();

  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      nombre:   ['', Validators.required],
      contacto: ['', [Validators.required, Validators.email]],
      telefono: ['', [Validators.required, Validators.minLength(7)]],
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if ('provider' in changes) {
      if (this.provider) {
        this.form.patchValue({
          nombre:   this.provider.nombre ?? '',
          contacto: this.provider.contacto ?? '',
          telefono: this.provider.telefono ?? '',
        });
        this.form.markAsPristine();
      } else {
        this.form.reset();
      }
    }
  }

  submit(): void {
    if (this.form.invalid) return;
    this.save.emit(this.form.value as Omit<Provider, 'id'>);
  }

  onHide(): void {
    this.form.reset();
    this.close.emit();
  }
}
