import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ExcursionService } from './excursion.service';

@Controller()
export class ExcursionController{
    constructor(private readonly service: ExcursionService){}

    @Post('excursion')
    crear(@Body() datos:{nombre: string; duracionHoras: number})
    {return this.service.crearExcursion(datos.nombre, datos.duracionHoras)}

    @Get('excursion')
    listar(){
        return this.service.listarExcursion();
    }
}


