import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../enviroments/environments';
import { Provider } from '../../../core/models/provider.interface';

const PROVIDER_URL = `${environment.urlBase}Proveedores`;

@Injectable({ providedIn: 'root' })
export class ProviderService {
  constructor(private http: HttpClient) {}

  getProviders(): Observable<Provider[]> {
    return this.http.get<Provider[]>(PROVIDER_URL);
  }

  getProvider(id: number): Observable<Provider> {
    return this.http.get<Provider>(`${PROVIDER_URL}/${id}`);
  }

  createProvider(payload: Omit<Provider, 'id'>): Observable<Provider> {
    return this.http.post<Provider>(PROVIDER_URL, payload);
  }

  updateProvider(id: number, payload: Partial<Provider>): Observable<Provider> {
    return this.http.put<Provider>(`${PROVIDER_URL}/${id}`, payload);
  }

  deleteProvider(id: number): Observable<void> {
    return this.http.delete<void>(`${PROVIDER_URL}/${id}`);
  }
}
