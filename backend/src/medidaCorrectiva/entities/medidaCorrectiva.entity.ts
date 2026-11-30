import { Entity, PrimaryGeneratedColumn, Column, OneToMany, ManyToOne, JoinColumn } from "typeorm";
import { IncidenciaMedida } from "../../incidenciaMedida/entities/incidenciaMedida.entity";
import { Incidencia } from '../../incidencia/entities/incidencia.entity'; 

@Entity({name:'MEDIDA_CORRECTIVA'})
export class MedidaCorrectiva {
    @PrimaryGeneratedColumn({name: 'ID'})
    id!: number;

    @Column({name: 'NOMBRE', type: 'varchar', length: 100})
    nombre!: string;

    @OneToMany(() => IncidenciaMedida, incidenciamedida => incidenciamedida.medidaCorrectiva)
    incidenciasmedidas!: IncidenciaMedida[];

      @ManyToOne(() => Incidencia, incidencia => incidencia.medidaCorrectiva, { onDelete: 'RESTRICT' })
      @JoinColumn({ name: 'ID_INCIDENCIA' })
      incidencia!: Incidencia;

}