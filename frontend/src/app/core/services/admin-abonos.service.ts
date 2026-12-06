import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Abono, EstadoAbono } from '../models';

@Injectable({ providedIn: 'root' })
export class AdminAbonosService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiBaseUrl}/api/admin/abonos`;

  listar(estado?: EstadoAbono | ''): Observable<Abono[]> {
    let params = new HttpParams();
    if (estado) {
      params = params.set('estado', estado);
    }
    return this.http.get<Abono[]>(this.base, { params });
  }

  aprobar(id: string): Observable<Abono> {
    return this.http.patch<Abono>(`${this.base}/${id}/aprobar`, {});
  }

  rechazar(id: string): Observable<Abono> {
    return this.http.patch<Abono>(`${this.base}/${id}/rechazar`, {});
  }
}
