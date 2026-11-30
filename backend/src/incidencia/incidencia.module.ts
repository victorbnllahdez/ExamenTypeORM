import { Module } from '@nestjs/common';
import { IncidenciasService } from './incidencia.service';
import { IncicdenciasController } from './incidencia.controller';

@Module({
  controllers: [IncicdenciasController],
  providers: [IncidenciasService],
})
export class IncidenciasModule {}
