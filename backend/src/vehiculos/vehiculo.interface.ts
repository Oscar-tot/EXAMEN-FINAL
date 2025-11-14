export interface Vehiculo {
  id: number;
  modelo: string;
  capacidadCarga: number; // en kg
  aptoFragil: boolean;
  aptoPesado: boolean;
  autonomia: number; // en km
  disponible: boolean;
}

export interface AsignacionRequest {
  pedidoId: number;
}

export interface AsignacionResponse {
  vehiculo?: Vehiculo;
  asignado: boolean;
  razon?: string;
}