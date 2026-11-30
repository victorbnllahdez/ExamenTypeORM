import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MoreThanOrEqual, Repository } from 'typeorm';
import { Excursion } from './entities/excursion.entity';

@Injectable()
export class ExcursionService{
    constructor(@InjectRepository(Excursion) private readonly excursion: Repository<Excursion>){}
    crearExcursion(nombre: string, duracionHoras: number){
        const excursion = this.excursion.create({ nombre, duracionHoras});
        return this.excursion.save(excursion);
    }

    listarExcursion(){
        return this.excursion.find({order: {id: 'ASC'}})
    }

    async consultarExcursion(minimo: number){
        const excursion = await this.excursion.find({where:{duracionHoras:MoreThanOrEqual(minimo)}, order:{id: 'ASC'}});
        return{excursion};

    }
}

