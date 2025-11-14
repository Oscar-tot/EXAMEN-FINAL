export enum TipoCarga {
  FRAGIL = 'fragil',
  PESADA = 'pesada',
  ESTANDAR = 'estandar'
}

export interface Pedido {
  id: number;
  direccion: string;
  tipoCarga: TipoCarga;
  distancia: number;
  fechaCreacion: Date;
  vehiculoAsignado?: number;
}

export interface CreatePedidoDto {
  direccion: string;
  tipoCarga: TipoCarga;
  distancia: number;
}