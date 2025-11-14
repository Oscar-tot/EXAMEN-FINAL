import { Injectable } from '@nestjs/common';
import { Pedido, CreatePedidoDto, TipoCarga } from './pedido.interface';

@Injectable()
export class PedidosService {
  private pedidos: Pedido[] = [];
  private nextId = 1;

  createPedido(createPedidoDto: CreatePedidoDto): Pedido {
    const pedido: Pedido = {
      id: this.nextId++,
      direccion: createPedidoDto.direccion,
      tipoCarga: createPedidoDto.tipoCarga,
      distancia: createPedidoDto.distancia,
      fechaCreacion: new Date(),
    };

    this.pedidos.push(pedido);
    return pedido;
  }

  findAll(): Pedido[] {
    return this.pedidos;
  }

  findPendientes(): Pedido[] {
    return this.pedidos.filter(pedido => !pedido.vehiculoAsignado);
  }

  asignarVehiculo(pedidoId: number, vehiculoId: number): boolean {
    const pedido = this.pedidos.find(p => p.id === pedidoId);
    if (pedido) {
      pedido.vehiculoAsignado = vehiculoId;
      return true;
    }
    return false;
  }

  // Obtener los últimos N pedidos para verificar reglas
  getUltimosPedidos(cantidad: number): Pedido[] {
    return this.pedidos
      .filter(p => p.vehiculoAsignado) // Solo pedidos completados
      .sort((a, b) => b.fechaCreacion.getTime() - a.fechaCreacion.getTime())
      .slice(0, cantidad);
  }
}