import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Abono, EstadoAbono } from '../models';

@Injectable({ providedIn: 'root' })
export class AbonosService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiBaseUrl}/api/abonos`;

  historial(estado?: EstadoAbono | ''): Observable<Abono[]> {
    let params = new HttpParams();
    if (estado) {
      params = params.set('estado', estado);
    }
    return this.http.get<Abono[]>(this.base, { params });
  }
}
