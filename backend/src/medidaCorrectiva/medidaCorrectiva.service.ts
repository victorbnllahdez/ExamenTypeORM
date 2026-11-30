import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Equal, Repository } from 'typeorm';
import { MedidaCorrectiva } from './entities/medidaCorrectiva.entity';

@Injectable()
export class MedidasService {
    constructor(@InjectRepository(MedidaCorrectiva) private readonly medidas: Repository<MedidaCorrectiva>){}

}
