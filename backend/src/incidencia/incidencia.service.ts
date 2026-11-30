import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Equal, Repository } from 'typeorm';
import { Excursion } from '../excursion/entities/excursion.entity'; 
import { Incidencia } from './entities/incidencia.entity';

@Injectable()
export class IncidenciasService{
    constructor(@InjectRepository(Incidencia) private readonly incidencias: Repository<Incidencia>,
                @InjectRepository(Excursion) private readonly excursion: Repository<Excursion>){}
    crearIncidencias(descripcion: string, prioridad: number, excursionID: number ){
        const incidencia = this.incidencias.create({ descripcion, prioridad, excursion: {id:excursionID}});
        return this.incidencias.save(incidencia);
    }

    listarIncidencia(){
        return this.incidencias.find({relations: {excursion:true}, order: {id: 'ASC'}})
    }

    async cambiarExcursion(incidenciaID: number, excursionID: number  ){
        await this.incidencias.update(incidenciaID,{excursion:{id:excursionID}});
        return this.incidencias.findOneBy({id: incidenciaID});
    }

    async eliminarIncidencia(incidenciaID: number){
        await this.incidencias.delete(incidenciaID);
    }

    async listarPrioridad(prioridad: number){
        const incidencia = await this.incidencias.find({where: {prioridad: Equal(prioridad)}});
        return {incidencia};
    }

    async cambiarPrioridad(incidenciaID: number, prioridad: number){
        await this.incidencias.update(incidenciaID,{prioridad:prioridad});
        return this.incidencias.findOneBy({id: incidenciaID});
    }
}


