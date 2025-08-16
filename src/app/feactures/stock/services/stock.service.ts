import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../enviroments/environments';

export interface ProductStock {
  id: number;
  productoId: number;
  productoNombre?: string;
  proveedorId: number;
  proveedorNombre?: string;
  precio: number;
  stock: number;
  lote: string;
}

export type CreateProductStock = Omit<ProductStock, 'id' | 'productoNombre' | 'proveedorNombre'>;

const STOCK_URL = `${environment.urlBase}ProductoProveedor`;

@Injectable({ providedIn: 'root' })
export class StockService {
  constructor(private http: HttpClient) {}

  getAll(): Observable<ProductStock[]> {
    return this.http.get<ProductStock[]>(STOCK_URL);
  }

  getByProduct(productoId: number): Observable<ProductStock[]> {
    return this.http.get<ProductStock[]>(`${STOCK_URL}/ByProducto/${productoId}`);
  }

  create(payload: CreateProductStock): Observable<ProductStock> {
    return this.http.post<ProductStock>(STOCK_URL, payload);
  }

  update(payload: ProductStock): Observable<ProductStock> {
    return this.http.put<ProductStock>(STOCK_URL, payload);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${STOCK_URL}/${id}`);
  }
}
