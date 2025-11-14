import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../services/api.service';
import { Pedido, AsignacionResponse, Vehiculo } from '../models/models';

@Component({
  selector: 'app-lista-pedidos',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="pedidos-container">
      <h2>Lista de Pedidos</h2>
      
      <button (click)="loadPedidos()" class="btn btn-primary" [disabled]="isLoading">
        {{ isLoading ? 'Cargando...' : 'Actualizar Lista' }}
      </button>

      <div *ngIf="pedidos.length === 0 && !isLoading" class="alert">
        No hay pedidos registrados
      </div>

      <table *ngIf="pedidos.length > 0" class="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Dirección</th>
            <th>Tipo de Carga</th>
            <th>Distancia (km)</th>
            <th>Fecha</th>
            <th>Vehículo Asignado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let pedido of pedidos">
            <td>{{ pedido.id }}</td>
            <td>{{ pedido.direccion }}</td>
            <td>
              <span [ngClass]="getTipoCargaClass(pedido.tipoCarga)">
                {{ getTipoCargaLabel(pedido.tipoCarga) }}
              </span>
            </td>
            <td>{{ pedido.distancia }}</td>
            <td>{{ formatDate(pedido.fechaCreacion) }}</td>
            <td>
              <span *ngIf="pedido.vehiculoAsignado">
                {{ getVehiculoInfo(pedido.vehiculoAsignado) }}
              </span>
              <span *ngIf="!pedido.vehiculoAsignado">
                Sin asignar
              </span>
            </td>
            <td>
              <button 
                (click)="asignarVehiculo(pedido.id)"
                class="btn btn-success"
                [disabled]="isAssigning || pedido.vehiculoAsignado"
                *ngIf="!pedido.vehiculoAsignado">
                {{ isAssigning ? 'Asignando...' : 'Asignar Vehículo' }}
              </button>
              <span *ngIf="pedido.vehiculoAsignado">
                Asignado
              </span>
            </td>
          </tr>
        </tbody>
      </table>

      <div *ngIf="message" [ngClass]="{'alert': true, 'alert-success': isSuccess, 'alert-error': !isSuccess}">
        {{ message }}
      </div>
    </div>
  `,
  styles: [`
    .pedidos-container {
      background: white;
      padding: 20px;
      border-radius: 8px;
    }
    .badge {
      padding: 4px 8px;
      border-radius: 4px;
      color: white;
      font-size: 0.9em;
    }
    .badge-fragil {
      background-color: #ffc107;
      color: #212529;
    }
    .badge-pesada {
      background-color: #dc3545;
    }
    .badge-estandar {
      background-color: #6c757d;
    }
    .alert {
      white-space: pre-line;
      line-height: 1.5;
    }
  `]
})
export class ListaPedidosComponent implements OnInit {
  pedidos: Pedido[] = [];
  vehiculos: Vehiculo[] = [];
  isLoading = false;
  isAssigning = false;
  message = '';
  isSuccess = false;

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.loadVehiculos();
    this.loadPedidos();
  }

  loadVehiculos() {
    this.apiService.getVehiculos().subscribe({
      next: (vehiculos) => {
        this.vehiculos = vehiculos;
      },
      error: (error) => {
        console.error('Error cargando vehículos:', error);
      }
    });
  }

  loadPedidos() {
    this.isLoading = true;
    this.message = '';

    this.apiService.getPedidos().subscribe({
      next: (pedidos) => {
        this.pedidos = pedidos;
        this.isLoading = false;
      },
      error: (error) => {
        this.message = 'Error al cargar los pedidos';
        this.isSuccess = false;
        this.isLoading = false;
        console.error('Error:', error);
      }
    });
  }

  asignarVehiculo(pedidoId: number) {
    this.isAssigning = true;
    this.message = '';

    this.apiService.asignarVehiculo(pedidoId).subscribe({
      next: (response: AsignacionResponse) => {
        console.log('Respuesta de asignación:', response); // Para debugging
        
        if (response.asignado && response.vehiculo) {
          this.message = `VEHICULO ASIGNADO EXITOSAMENTE
          
Modelo: ${response.vehiculo.modelo}
ID del Vehiculo: ${response.vehiculo.id}
Capacidad de Carga: ${response.vehiculo.capacidadCarga} kg
Autonomia: ${response.vehiculo.autonomia} km
Apto para fragil: ${response.vehiculo.aptoFragil ? 'Si' : 'No'}
Apto para pesado: ${response.vehiculo.aptoPesado ? 'Si' : 'No'}`;
          this.isSuccess = true;
          this.loadPedidos(); // Recargar la lista
        } else {
          this.message = `NO SE PUDO ASIGNAR VEHICULO
          
${response.razon || 'Razon no especificada'}`;
          this.isSuccess = false;
        }
        this.isAssigning = false;
      },
      error: (error) => {
        console.error('Error completo:', error); // Para debugging
        this.message = 'ERROR AL CONECTAR CON EL SERVIDOR';
        this.isSuccess = false;
        this.isAssigning = false;
      }
    });
  }

  getTipoCargaLabel(tipo: string): string {
    switch (tipo) {
      case 'fragil': return 'Frágil';
      case 'pesada': return 'Pesada';
      case 'estandar': return 'Estándar';
      default: return tipo;
    }
  }

  getTipoCargaClass(tipo: string): string {
    switch (tipo) {
      case 'fragil': return 'badge badge-fragil';
      case 'pesada': return 'badge badge-pesada';
      case 'estandar': return 'badge badge-estandar';
      default: return 'badge';
    }
  }

  formatDate(date: Date | string): string {
    const d = new Date(date);
    return d.toLocaleDateString() + ' ' + d.toLocaleTimeString();
  }

  getVehiculoInfo(vehiculoId: number): string {
    const vehiculo = this.vehiculos.find(v => v.id === vehiculoId);
    if (vehiculo) {
      return `${vehiculo.modelo} (ID: ${vehiculo.id})`;
    }
    return `Vehículo ID: ${vehiculoId}`;
  }
}