import { Controller, Post, Get, Body } from '@nestjs/common';
import { PedidosService } from './pedidos.service';
import { CreatePedidoDto, Pedido } from './pedido.interface';

@Controller('pedidos')
export class PedidosController {
  constructor(private readonly pedidosService: PedidosService) {}

  @Post()
  create(@Body() createPedidoDto: CreatePedidoDto): Pedido {
    return this.pedidosService.createPedido(createPedidoDto);
  }

  @Get()
  findAll(): Pedido[] {
    return this.pedidosService.findAll();
  }

  @Get('pendientes')
  findPendientes(): Pedido[] {
    return this.pedidosService.findPendientes();
  }
}