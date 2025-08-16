import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Provider } from '../../../../../core/models/provider.interface';
import { ProviderService } from '../../../services/provider.service';
import { ProviderFormComponent } from '../../form/provider-form/provider-form.component';

// import { Provider } from '../../../core/models/provider.interface';
// import { ProviderService } from '../../services/provider.service';
// import { ProviderFormComponent } from '../form/form.component';

@Component({
  selector: 'app-list-providers',
  standalone: true,
  imports: [
    CommonModule,
    TableModule,
    ButtonModule,
    ConfirmDialogModule,
    ToastModule,
    ProviderFormComponent
    // ProviderFormComponent
  ],
    providers: [ConfirmationService, MessageService],

  templateUrl: './list-providers.component.html',
  styleUrls: ['./list-providers.component.scss']
})
export class ListProvidersComponent implements OnInit {
  providers: Provider[] = [];
  loading = true;

  formVisible = false;
  selectedProvider: Provider | null = null;

  baseClass = 'product';

  constructor(
    private api: ProviderService,
    private confirmation: ConfirmationService,
    private messages: MessageService
  ) {}

  ngOnInit(): void {
    this.loadProviders();
  }

  loadProviders(): void {
    this.loading = true;
    this.api.getProviders().subscribe({
      next: (data) => { this.providers = data; this.loading = false; },
      error: () => {
        this.loading = false;
        this.messages.add({ severity: 'error', summary: 'Error', detail: 'No se pudieron cargar los proveedores' });
      }
    });
  }

  openForm(provider?: Provider): void {
    this.selectedProvider = provider ? { ...provider } : null; // clon
    this.formVisible = true;
  }

  onCloseForm(): void {
    this.formVisible = false;
    this.selectedProvider = null;
  }

  saveProvider(data: Omit<Provider, 'id'>): void {
    if (this.selectedProvider) {
      const payload: Provider = { ...this.selectedProvider, ...data, id: this.selectedProvider.id };
      this.api.updateProvider(this.selectedProvider.id, payload).subscribe({
        next: () => {
          this.messages.add({ severity: 'success', summary: 'Actualizado', detail: 'Proveedor actualizado' });
          this.loadProviders();
          this.onCloseForm();
        },
        error: () => this.messages.add({ severity: 'error', summary: 'Error', detail: 'No se pudo actualizar el proveedor' })
      });
    } else {
      this.api.createProvider(data).subscribe({
        next: () => {
          this.messages.add({ severity: 'success', summary: 'Creado', detail: 'Proveedor creado' });
          this.loadProviders();
          this.onCloseForm();
        },
        error: () => this.messages.add({ severity: 'error', summary: 'Error', detail: 'No se pudo crear el proveedor' })
      });
    }
  }

  deleteProvider(id: number): void {
    this.confirmation.confirm({
      message: '¿Estás seguro de eliminar este proveedor?',
      acceptLabel: 'Sí',
      rejectLabel: 'No',
      accept: () => {
        this.api.deleteProvider(id).subscribe({
          next: () => {
            this.messages.add({ severity: 'success', summary: 'Eliminado', detail: 'Proveedor eliminado' });
            this.loadProviders();
          },
          error: () => this.messages.add({ severity: 'error', summary: 'Error', detail: 'No se pudo eliminar el proveedor' })
        });
      }
    });
  }
}
