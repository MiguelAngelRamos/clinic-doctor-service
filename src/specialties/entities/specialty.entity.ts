// src/specialties/entities/specialty.entity.ts
//
// Especialidad médica — catálogo que pertenece al dominio del médico.
// Por eso vive en doctor-service y no en un servicio separado.
// Una especialidad sin médico no tiene razón de existir como entidad autónoma.
//
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { Doctor } from "../../doctors/entities/doctor.entity";

@Entity("specialties")
export class Specialty {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  // Nombre único — no pueden existir dos especialidades iguales
  @Column({ unique: true, length: 100 })
  name!: string;

  @Column({ type: "text", nullable: true })
  description!: string | null;

  // Relación inversa — un médico puede tener varias especialidades
  // ManyToMany se gestiona desde el lado Doctor (es el owning side)
  @ManyToMany(() => Doctor, (doctor) => doctor.specialties)
  doctors!: Doctor[];

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at" })
  updatedAt!: Date;
}
