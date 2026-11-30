import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';
import { IncidenciaMedida } from './entities/incidenciaMedida.entity'; 
import { Incidencia } from 'src/incidencia/entities/incidencia.entity';
import { MedidaCorrectiva } from 'src/medidaCorrectiva/entities/medidaCorrectiva.entity'; 

@Injectable()
export class IncidenciasMedidasService {
  constructor(
    @InjectRepository(Incidencia) private readonly incidencias: Repository<Incidencia>,
    @InjectRepository(MedidaCorrectiva) private readonly medidas: Repository<MedidaCorrectiva>,
    @InjectRepository(IncidenciaMedida) private readonly incidenciasmedidas: Repository<IncidenciaMedida>,
  ) {}

  crearMedidas(estado: string) {
    const incimedida = this.incidenciasmedidas.create({ estado });
    return this.incidenciasmedidas.save(incimedida);
  }

  listarIncidenciasMedidas() {
    return this.incidenciasmedidas.find({ order: { estado: 'ASC' } });
  }

}