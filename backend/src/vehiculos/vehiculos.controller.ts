import { Controller, Get, Post, Query, Body } from '@nestjs/common';
import { VehiculosService } from './vehiculos.service';
import { Vehiculo, AsignacionResponse, AsignacionRequest } from './vehiculo.interface';

@Controller('vehiculos')
export class VehiculosController {
  constructor(private readonly vehiculosService: VehiculosService) {}

  @Get()
  findAll(): Vehiculo[] {
    return this.vehiculosService.findAll();
  }

  @Get('asignacion')
  asignarVehiculo(@Query('pedidoId') pedidoId: string): AsignacionResponse {
    const pedidoIdNumber = parseInt(pedidoId, 10);
    return this.vehiculosService.asignarVehiculo(pedidoIdNumber);
  }

  @Post('asignacion')
  asignarVehiculoPost(@Body() request: AsignacionRequest): AsignacionResponse {
    return this.vehiculosService.asignarVehiculo(request.pedidoId);
  }
}