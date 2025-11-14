import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Habilitar CORS para el frontend Angular
  app.enableCors({
    origin: 'http://localhost:4200',
    credentials: true,
  });
  
  await app.listen(3000);
  console.log('Backend running on http://localhost:3000');
  console.log('Nombre: Oscar Armando Tot Caal');
  console.log('Carnet: 1690-21-14978');
}
bootstrap();