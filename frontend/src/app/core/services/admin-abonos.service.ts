import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Abono } from '../models';

@Injectable({ providedIn: 'root' })
export class AdminAbonosService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiBaseUrl}/api/admin/abonos`;

  listar(): Observable<Abono[]> {
    return this.http.get<Abono[]>(this.base);
  }

  aprobar(id: string): Observable<Abono> {
    return this.http.patch<Abono>(`${this.base}/${id}/aprobar`, {});
  }

  rechazar(id: string): Observable<Abono> {
    return this.http.patch<Abono>(`${this.base}/${id}/rechazar`, {});
  }
}