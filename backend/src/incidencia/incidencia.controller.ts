import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { IncidenciasService } from './incidencia.service';


@Controller()
export class IncicdenciasController{
    constructor(private readonly service: IncidenciasService){}

    @Post('incidencia')
    crear(@Body() datos:{nombre: string; superficieM2: number, excursionID: number})
    {return this.service.crearIncidencias(datos.nombre, datos.superficieM2, datos.excursionID)}

    @Get('incidencia')
    listar(){
        return this.service.listarIncidencia();
    }

    @Patch('incidencia/:incidenciaID')
    cambiarPrioridad(@Param('incidenciaID') incidenciaID: string, @Body() datos: {prioridad: number})
    {return this.service.cambiarPrioridad(Number(incidenciaID),datos.prioridad);
}

    @Patch('incidencia/:incidenciaID/excursion')
    cambiarexcursion(@Param('incidenciaID') incidenciaID: string, @Body() datos: {excursionID: number}){
      return this.service.cambiarExcursion(Number(incidenciaID), datos.excursionID);
    }

    @Delete('incidencia/:incidenciaID')
    eliminar(@Param('incidenteID') incidenteID: string){
      return this.service.eliminarIncidencia(Number(incidenteID));
    }


}