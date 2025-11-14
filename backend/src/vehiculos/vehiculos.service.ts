import { Injectable } from '@nestjs/common';
import { Vehiculo, AsignacionResponse } from './vehiculo.interface';
import { PedidosService } from '../pedidos/pedidos.service';
import { Pedido, TipoCarga } from '../pedidos/pedido.interface';

@Injectable()
export class VehiculosService {
  private vehiculos: Vehiculo[] = [
    {
      id: 1,
      modelo: 'Ford Transit Connect',
      capacidadCarga: 500,
      aptoFragil: true,
      aptoPesado: false,
      autonomia: 200,
      disponible: true,
    },
    {
      id: 2,
      modelo: 'Mercedes Sprinter',
      capacidadCarga: 1500,
      aptoFragil: false,
      aptoPesado: true,
      autonomia: 300,
      disponible: true,
    },
    {
      id: 3,
      modelo: 'Nissan NV200',
      capacidadCarga: 700,
      aptoFragil: true,
      aptoPesado: false,
      autonomia: 180,
      disponible: true,
    },
    {
      id: 4,
      modelo: 'Iveco Daily',
      capacidadCarga: 2000,
      aptoFragil: false,
      aptoPesado: true,
      autonomia: 250,
      disponible: true,
    },
    {
      id: 5,
      modelo: 'Volkswagen Caddy',
      capacidadCarga: 600,
      aptoFragil: false,
      aptoPesado: false,
      autonomia: 220,
      disponible: true,
    },
  ];

  constructor(private readonly pedidosService: PedidosService) {}

  findAll(): Vehiculo[] {
    return this.vehiculos;
  }

  asignarVehiculo(pedidoId: number): AsignacionResponse {
    const pedidos = this.pedidosService.findAll();
    const pedido = pedidos.find(p => p.id === pedidoId);

    if (!pedido) {
      return {
        asignado: false,
        razon: 'Pedido no encontrado',
      };
    }

    if (pedido.vehiculoAsignado) {
      return {
        asignado: false,
        razon: 'El pedido ya tiene un vehículo asignado',
      };
    }

    // Verificar regla avanzada: Si los últimos 2 pedidos fueron de carga pesada
    const ultimosPedidos = this.pedidosService.getUltimosPedidos(2);
    const prohibirVehiculosPesados = ultimosPedidos.length === 2 && 
      ultimosPedidos.every(p => p.tipoCarga === TipoCarga.PESADA);

    // Filtrar vehículos disponibles según las reglas
    const vehiculosDisponibles = this.vehiculos.filter(vehiculo => {
      if (!vehiculo.disponible) return false;
      
      // Verificar autonomía
      if (vehiculo.autonomia < pedido.distancia) return false;

      // Verificar aptitud para carga frágil
      if (pedido.tipoCarga === TipoCarga.FRAGIL && !vehiculo.aptoFragil) {
        return false;
      }

      // Verificar aptitud para carga pesada
      if (pedido.tipoCarga === TipoCarga.PESADA && !vehiculo.aptoPesado) {
        return false;
      }

      // Aplicar regla avanzada: prohibir vehículos pesados si es necesario
      if (prohibirVehiculosPesados && vehiculo.aptoPesado) {
        return false;
      }

      return true;
    });

    if (vehiculosDisponibles.length === 0) {
      let razon = 'No hay vehículos disponibles que cumplan los requisitos';
      
      if (prohibirVehiculosPesados) {
        razon += ' (vehículos pesados bloqueados por regla avanzada)';
      }

      return {
        asignado: false,
        razon,
      };
    }

    // Seleccionar el primer vehículo disponible (se puede mejorar con más lógica)
    const vehiculoSeleccionado = vehiculosDisponibles[0];

    // Asignar el vehículo al pedido
    this.pedidosService.asignarVehiculo(pedidoId, vehiculoSeleccionado.id);

    return {
      vehiculo: vehiculoSeleccionado,
      asignado: true,
    };
  }

  liberarVehiculo(vehiculoId: number): boolean {
    const vehiculo = this.vehiculos.find(v => v.id === vehiculoId);
    if (vehiculo) {
      vehiculo.disponible = true;
      return true;
    }
    return false;
  }
}