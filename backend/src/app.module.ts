import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PedidosModule } from './pedidos/pedidos.module';
import { VehiculosModule } from './vehiculos/vehiculos.module';

@Module({
  imports: [PedidosModule, VehiculosModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}