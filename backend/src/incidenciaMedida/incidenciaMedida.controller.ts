import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, ControllerOptions } from '@nestjs/common';
import { IncidenciasMedidasService } 


@Controller()
    export class IncidenciasMedidasController{
        constructor(private readonly service: IncidenciasMedidasService) {}

        @Post('')
  crearIncimedidas(@Body() datos: {estado: string }) {
    return this.service.crearMedidas(datos.estado);
  }

  @Get('')
  listarIncimedidas() {
    return this.service.listarIncidenciasMedidas();
  }

}
