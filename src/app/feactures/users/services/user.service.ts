import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../enviroments/environments';

const USER_URL = `${environment.urlBase}Usuario`;

export interface UserRow {
  id: number;
  nombre: string;
  email: string;
  rolId: number;
}

export interface CreateUserDto {
  nombre: string;
  email: string;
  passwordHash: string;
  rolId: number;
}

export interface UpdateUserDto {
  id: number;
  nombre: string;
  email: string;
  passwordHash: string;
  rolId: number;
}

@Injectable({ providedIn: 'root' })
export class UserService {
  constructor(private http: HttpClient) {}

  getAll(): Observable<UserRow[]> {
    return this.http.get<UserRow[]>(`${USER_URL}/todos`);
  }

  getById(id: number): Observable<UserRow> {
    return this.http.get<UserRow>(`${USER_URL}/${id}`);
  }

  create(body: CreateUserDto): Observable<UserRow> {
    return this.http.post<UserRow>(`${USER_URL}/crear`, body);
  }

  update(body: UpdateUserDto): Observable<UserRow> {
    return this.http.put<UserRow>(`${USER_URL}/actualizar`, body);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${USER_URL}/eliminar/${id}`);
  }
}
