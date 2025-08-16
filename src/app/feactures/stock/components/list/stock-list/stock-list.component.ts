import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { ConfirmationService, MessageService } from 'primeng/api';
import { CreateProductStock, ProductStock, StockService } from '../../../services/stock.service';
import { StockFormComponent } from '../../form/stock-form/stock-form.component';

@Component({
  selector: 'app-stock-list',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, ConfirmDialogModule, ToastModule, StockFormComponent],
  providers: [ConfirmationService, MessageService, StockFormComponent],
  templateUrl: './stock-list.component.html',
  styleUrls: ['./stock-list.component.scss']
})
export class StockListComponent implements OnInit {
  baseClass = 'stock';

  stocks: ProductStock[] = [];
  loading = true;

  formVisible = false;
  selectedRow: ProductStock | null = null;

  constructor(
    private api: StockService,
    private confirm: ConfirmationService,
    private msg: MessageService
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.api.getAll().subscribe({
      next: rows => { this.stocks = rows; this.loading = false; },
      error: () => {
        this.loading = false;
        this.msg.add({ severity: 'error', summary: 'Error', detail: 'No se pudo cargar el stock' });
      }
    });
  }

  openForm(row?: ProductStock) {
    this.selectedRow = row ? { ...row } : null;
    this.formVisible = true;
  }

  saveStock(data: CreateProductStock | ProductStock) {
    if (this.selectedRow) {
      const payload: ProductStock = { ...(this.selectedRow as ProductStock), ...(data as ProductStock) };
      this.api.update(payload).subscribe({
        next: () => { this.msg.add({ severity: 'success', summary: 'Actualizado', detail: 'Lote actualizado' }); this.load(); this.onCloseForm(); },
        error: () => this.msg.add({ severity: 'error', summary: 'Error', detail: 'No se pudo actualizar' })
      });
    } else {
      this.api.create(data as CreateProductStock).subscribe({
        next: () => { this.msg.add({ severity: 'success', summary: 'Creado', detail: 'Lote creado' }); this.load(); this.onCloseForm(); },
        error: () => this.msg.add({ severity: 'error', summary: 'Error', detail: 'No se pudo crear' })
      });
    }
  }

  onCloseForm() {
    this.formVisible = false;
    this.selectedRow = null;
  }

  delete(id: number) {
    this.confirm.confirm({
      message: '¿Estás seguro de eliminar este lote de stock?',
      acceptLabel: 'Sí',
      rejectLabel: 'No',
      accept: () => {
        this.api.delete(id).subscribe({
          next: () => { this.msg.add({ severity: 'success', summary: 'Eliminado', detail: 'Lote eliminado' }); this.load(); },
          error: () => this.msg.add({ severity: 'error', summary: 'Error', detail: 'No se pudo eliminar' })
        });
      }
    });
  }
}
