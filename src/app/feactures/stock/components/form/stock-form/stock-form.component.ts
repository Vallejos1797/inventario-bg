import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { DropdownModule } from 'primeng/dropdown';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';

import { Product } from '../../../../../core/models/product.interface';
import { Provider } from '../../../../../core/models/provider.interface';
import { CreateProductStock, ProductStock } from '../../../services/stock.service';
import { ProductService } from '../../../../products/services/product.service';
import { ProviderService } from '../../../../providers/services/provider.service';


@Component({
  selector: 'app-stock-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, DialogModule, DropdownModule, InputTextModule, ButtonModule],
  templateUrl: './stock-form.component.html',
  styleUrls: ['./stock-form.component.scss']
})
export class StockFormComponent implements OnChanges {
  @Input() visible = false;
  @Input() row: ProductStock | null = null;

  @Output() save = new EventEmitter<CreateProductStock | ProductStock>();
  @Output() close = new EventEmitter<void>();

  form!: FormGroup;

  products: Product[] = [];
  providers: Provider[] = [];

  constructor(
    private fb: FormBuilder,
    private productApi: ProductService,
    private providerApi: ProviderService
  ) {
    this.form = this.fb.group({
      productoId: [null, Validators.required],
      proveedorId: [null, Validators.required],
      precio: [null, [Validators.required, Validators.min(0)]],
      stock: [null, [Validators.required, Validators.min(0)]],
      lote: ['', Validators.required]
    });

    this.productApi.getProducts().subscribe(p => (this.products = p));
    this.providerApi.getProviders().subscribe(p => (this.providers = p));
  }

  ngOnChanges(changes: SimpleChanges): void {
    if ('row' in changes) {
      if (this.row) {
        this.form.patchValue({
          productoId: this.row.productoId,
          proveedorId: this.row.proveedorId,
          precio: this.row.precio,
          stock: this.row.stock,
          lote: this.row.lote
        });
        this.form.markAsPristine();
      } else {
        this.form.reset();
      }
    }
  }

  submit(): void {
    if (this.form.invalid) return;
    const payload = this.form.value as CreateProductStock;

    if (this.row) {
      const merged: ProductStock = { ...this.row, ...payload };
      this.save.emit(merged);
    } else {
      this.save.emit(payload);
    }
  }

  onHide(): void {
    this.form.reset();
    this.close.emit();
  }
}
