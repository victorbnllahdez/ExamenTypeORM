import { Incidencia } from "src/incidencia/entities/incidencia.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: 'EXCURSION' })
export class Excursion {
  @PrimaryGeneratedColumn({ name: 'ID'})
 id!: number;

  @Column({ name: 'NOMBRE', type: 'varchar', length: 120 })
  nombre!: string;

  @Column({ name: 'DURACION_HORAS', type: 'integer'})
  duracionHoras!: number;

  @OneToMany(() =>Incidencia, incidencia => incidencia.excursion)
    incidencias!: Incidencia[];
}