import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IncidenciaMedida } from './entities/incidenciaMedida.entity'; 
import { Incidencia } from 'src/incidencia/entities/incidencia.entity';
import { MedidaCorrectiva } from 'src/medidaCorrectiva/entities/medidaCorrectiva.entity'; 
import { IncidenciasMedidasController } from '../incidenciaMedida/incidenciaMedida.controller';
import { IncidenciasMedidasService } from '../incidenciaMedida/incidenciaMedida.service';

@Module({
  imports: [TypeOrmModule.forFeature([IncidenciaMedida, Incidencia, MedidaCorrectiva])],
  providers: [IncidenciasMedidasController],
  controllers: [IncidenciasMedidasService],
})
export class AsignacionesModule {}

