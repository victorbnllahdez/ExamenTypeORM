import { Controller } from '@nestjs/common';
import { MedidasService } from './medidaCorrectiva.service';

@Controller('medidas')
export class MedidasController {
  constructor(private readonly service: MedidasService) {
  }
}
