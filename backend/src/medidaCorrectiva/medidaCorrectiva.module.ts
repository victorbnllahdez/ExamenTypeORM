import { Module } from '@nestjs/common';
import { MedidasService } from './medidaCorrectiva.service';
import { MedidasController } from './medidaCorrectiva.controller';

@Module({
  controllers: [MedidasController],
  providers: [MedidasService],
})
export class MedidasModule {}
