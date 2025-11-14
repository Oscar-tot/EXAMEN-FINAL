import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Vehicle Assignment API is running! | Desarrollado por: Oscar Armando Tot Caal (1690-21-14978)';
  }
}