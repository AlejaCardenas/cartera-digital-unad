export type RolUsuario = 'VENDEDOR' | 'ADMINISTRADOR';

export type Periodicidad = 'QUINCENAL' | 'MENSUAL';
export type MedioPago = 'EFECTIVO' | 'TRANSFERENCIA' | 'NEQUI';
export type EstadoAbono = 'APROBADO' | 'PENDIENTE' | 'RECHAZADO';
export type EstadoVenta = 'PENDIENTE' | 'PARCIAL' | 'PAGADA';
export type EstadoCuota = 'PENDIENTE' | 'PARCIAL' | 'PAGADA' | 'VENCIDA';

export interface Usuario {
  id: string;
  nombre: string;
  email: string;
  rol: RolUsuario;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: Usuario;
}

export interface Cliente {
  id: string;
  identificacion: string;
  nombre: string;
  apellidos: string;
  nombreCompleto?: string;
  telefono: string;
  correo?: string | null;
  direccion?: string | null;
  registradoEn?: string;
}

export interface ClienteCreate {
  identificacion: string;
  nombre: string;
  apellidos: string;
  telefono: string;
  correo?: string;
  direccion?: string;
}

export interface VentaCreate {
  clienteId: string;
  descripcion: string;
  valorTotal: number;
  numeroCuotas: number;
  periodicidad: Periodicidad;
  fechaInicioPagos: string;
}

export interface CuotaSimulada {
  numeroCuota: number;
  fechaVencimiento: string;
  valor: number;
}

export interface VentaSimulacion {
  clienteId: string;
  descripcion: string;
  valorTotal: number;
  numeroCuotas: number;
  periodicidad: Periodicidad;
  fechaInicioPagos: string;
  cuotas: CuotaSimulada[];
  sumaCuotas: number;
}

export interface Venta {
  id: string;
  clienteId: string;
  clienteNombre?: string;
  clienteIdentificacion?: string;
  descripcion: string;
  valorTotal: number;
  valorAbonado: number;
  saldoPendiente: number;
  numeroCuotas: number;
  periodicidad: Periodicidad;
  fechaInicioPagos: string;
  estado: EstadoVenta;
  registradoEn?: string;
  cuotas?: Cuota[];
}

export interface Cuota {
  id: string;
  numeroCuota: number;
  fechaVencimiento: string;
  valor: number;
  valorPagado: number;
  saldoPendiente: number;
  estado: EstadoCuota;
}

export interface AbonoCreate {
  valor: number;
  medioPago: MedioPago;
  fecha: string;
  referencia?: string;
  observacion?: string;
}

export interface Abono {
  id: string;
  ventaId?: string;
  ventaDescripcion?: string;
  clienteId?: string;
  clienteNombre?: string;
  vendedorId?: string;
  vendedorNombre?: string;
  valor: number;
  medioPago: MedioPago;
  fecha: string;
  referencia?: string | null;
  observacion?: string | null;
  estado: EstadoAbono;
  registradoEn?: string;
}
