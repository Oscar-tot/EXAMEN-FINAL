import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Pedido, CreatePedidoDto, Vehiculo, AsignacionResponse } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) { }

  // Pedidos
  createPedido(pedido: CreatePedidoDto): Observable<Pedido> {
    return this.http.post<Pedido>(`${this.baseUrl}/pedidos`, pedido);
  }

  getPedidos(): Observable<Pedido[]> {
    return this.http.get<Pedido[]>(`${this.baseUrl}/pedidos`);
  }

  getPedidosPendientes(): Observable<Pedido[]> {
    return this.http.get<Pedido[]>(`${this.baseUrl}/pedidos/pendientes`);
  }

  // Vehículos
  getVehiculos(): Observable<Vehiculo[]> {
    return this.http.get<Vehiculo[]>(`${this.baseUrl}/vehiculos`);
  }

  asignarVehiculo(pedidoId: number): Observable<AsignacionResponse> {
    return this.http.get<AsignacionResponse>(`${this.baseUrl}/vehiculos/asignacion?pedidoId=${pedidoId}`);
  }
}