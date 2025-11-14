import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api.service';
import { TipoCarga, CreatePedidoDto } from '../models/models';

@Component({
  selector: 'app-crear-pedido',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="form-container">
      <h2>Crear Nuevo Pedido</h2>
      <form (ngSubmit)="onSubmit()" #pedidoForm="ngForm">
        <div class="form-group">
          <label for="direccion">Dirección:</label>
          <input 
            type="text" 
            id="direccion" 
            name="direccion"
            [(ngModel)]="pedido.direccion" 
            required 
            #direccion="ngModel">
          <div *ngIf="direccion.invalid && direccion.touched" class="error">
            La dirección es requerida
          </div>
        </div>

        <div class="form-group">
          <label for="tipoCarga">Tipo de Carga:</label>
          <select 
            id="tipoCarga" 
            name="tipoCarga"
            [(ngModel)]="pedido.tipoCarga" 
            required 
            #tipoCarga="ngModel">
            <option value="">Seleccione un tipo</option>
            <option [value]="TipoCarga.ESTANDAR">Estándar</option>
            <option [value]="TipoCarga.FRAGIL">Frágil</option>
            <option [value]="TipoCarga.PESADA">Pesada</option>
          </select>
          <div *ngIf="tipoCarga.invalid && tipoCarga.touched" class="error">
            El tipo de carga es requerido
          </div>
        </div>

        <div class="form-group">
          <label for="distancia">Distancia (km):</label>
          <input 
            type="number" 
            id="distancia" 
            name="distancia"
            [(ngModel)]="pedido.distancia" 
            required 
            min="1"
            #distancia="ngModel">
          <div *ngIf="distancia.invalid && distancia.touched" class="error">
            La distancia debe ser mayor a 0
          </div>
        </div>

        <button 
          type="submit" 
          class="btn btn-primary"
          [disabled]="pedidoForm.invalid || isLoading">
          {{ isLoading ? 'Creando...' : 'Crear Pedido' }}
        </button>
      </form>

      <div *ngIf="message" [ngClass]="{'alert': true, 'alert-success': isSuccess, 'alert-error': !isSuccess}">
        {{ message }}
      </div>
    </div>
  `,
  styles: [`
    .form-container {
      background: white;
      padding: 20px;
      border-radius: 8px;
      margin-bottom: 20px;
    }
    .error {
      color: #dc3545;
      font-size: 0.9em;
      margin-top: 5px;
    }
  `]
})
export class CrearPedidoComponent {
  TipoCarga = TipoCarga;
  
  pedido: CreatePedidoDto = {
    direccion: '',
    tipoCarga: TipoCarga.ESTANDAR,
    distancia: 0
  };

  isLoading = false;
  message = '';
  isSuccess = false;

  constructor(private apiService: ApiService) {}

  onSubmit() {
    if (this.pedido.direccion && this.pedido.tipoCarga && this.pedido.distancia > 0) {
      this.isLoading = true;
      this.message = '';

      this.apiService.createPedido(this.pedido).subscribe({
        next: (response) => {
          this.message = `Pedido creado exitosamente con ID: ${response.id}`;
          this.isSuccess = true;
          this.resetForm();
          this.isLoading = false;
        },
        error: (error) => {
          this.message = 'Error al crear el pedido';
          this.isSuccess = false;
          this.isLoading = false;
          console.error('Error:', error);
        }
      });
    }
  }

  resetForm() {
    this.pedido = {
      direccion: '',
      tipoCarga: TipoCarga.ESTANDAR,
      distancia: 0
    };
  }
}