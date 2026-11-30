import { Column, Entity, JoinColumn, ManyToOne, PrimaryColumn } from 'typeorm';

import { MedidaCorrectiva } from '../../medidaCorrectiva/entities/medidaCorrectiva.entity'; 

@Entity({ name: 'INCIDENCIAMEDIDA' })
export class IncidenciaMedida {
  @PrimaryColumn({ name: 'ID_INCIDENCIA', type: 'integer' })
  incidenciaId!: number;

  @PrimaryColumn({ name: 'ID_MEDIDA_CORRECTIVA', type: 'integer' })
  medidaCorrectivaId!: number;

  @Column({ name: 'ESTADO', type: 'varchar', length: 100 })
  estado!: string;



  @ManyToOne(() => MedidaCorrectiva, medidaCorrectiva => medidaCorrectiva.incidenciasmedidas, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'ID_MEDIDA' })
  medidaCorrectiva!: MedidaCorrectiva;
}
