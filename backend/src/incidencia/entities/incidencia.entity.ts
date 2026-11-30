import { Column, Entity, JoinColumn, ManyToOne, PrimaryColumn, OneToMany } from 'typeorm';
import { Excursion } from '../../excursion/entities/excursion.entity'; 
import { MedidaCorrectiva } from 'src/medidaCorrectiva/entities/medidaCorrectiva.entity';

@Entity({ name: 'INCIDENCIA' })
export class Incidencia {
  @PrimaryColumn({ name: 'ID', type: 'integer' })
  id!: number;

  @Column({name: 'DESCRIPCION', type: 'varchar', length: 100})
    descripcion!: string;

    @Column({name: 'PRIORIDAD', type:'int'})
    prioridad!: number;

    @OneToMany(() => MedidaCorrectiva, medidaCorrectiva => medidaCorrectiva.incidencia)
    medidaCorrectiva!: MedidaCorrectiva[];

  @ManyToOne(() => Excursion, excursion => excursion.incidencias, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'ID_EXCURSION' })
  excursion!: Excursion;
}
