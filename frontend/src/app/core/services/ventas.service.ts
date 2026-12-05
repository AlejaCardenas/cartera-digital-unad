import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  Abono,
  AbonoCreate,
  Cuota,
  Venta,
  VentaCreate,
  VentaSimulacion,
} from '../models';

@Injectable({ providedIn: 'root' })
export class VentasService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiBaseUrl}/api/ventas`;

  listar(): Observable<Venta[]> {
    return this.http.get<Venta[]>(this.base);
  }

  obtener(id: string): Observable<Venta> {
    return this.http.get<Venta>(`${this.base}/${id}`);
  }

  simular(payload: VentaCreate): Observable<VentaSimulacion> {
    return this.http.post<VentaSimulacion>(`${this.base}/simular`, payload);
  }

  crear(payload: VentaCreate): Observable<Venta> {
    return this.http.post<Venta>(this.base, payload);
  }

  listarCuotas(ventaId: string): Observable<Cuota[]> {
    return this.http.get<Cuota[]>(`${this.base}/${ventaId}/cuotas`);
  }

  listarAbonos(ventaId: string): Observable<Abono[]> {
    return this.http.get<Abono[]>(`${this.base}/${ventaId}/abonos`);
  }

  registrarAbono(ventaId: string, payload: AbonoCreate): Observable<Abono> {
    return this.http.post<Abono>(`${this.base}/${ventaId}/abonos`, payload);
  }
}