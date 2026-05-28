// src/doctors/entities/doctor.entity.ts
//
// Perfil del médico — contiene datos profesionales y sus especialidades.
// userId es referencia lógica al usuario en user-service (sin FK real).
//
import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinTable,
  ManyToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { Specialty } from "../../specialties/entities/specialty.entity";

@Entity("doctors")
export class Doctor {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  // Referencia lógica al usuario en user-service
  // Sin FK real — integridad garantizada por protocolo HTTP REST
  @Index({ unique: true })
  @Column({ name: "user_id", type: "uuid" })
  userId!: string;

  @Column({ name: "first_name", length: 100 })
  firstName!: string;

  @Column({ name: "last_name", length: 100 })
  lastName!: string;

  // Número de licencia médica — único por médico
  @Column({ name: "license_number", length: 50, unique: true })
  licenseNumber!: string;

  @Column({ type: "varchar", length: 20, nullable: true })
  phone!: string | null;

  @Column({ type: "text", nullable: true })
  bio!: string | null;

  @Column({
    name: "consultation_fee",
    type: "decimal",
    precision: 10,
    scale: 2,
    nullable: true,
  })
  consultationFee!: number | null;

  @Column({ name: "is_active", default: true })
  isActive!: boolean;

  // Relación ManyToMany con Specialty
  // @JoinTable define que Doctor es el owning side
  // TypeORM crea la tabla intermedia doctor_specialties automáticamente
  @ManyToMany(() => Specialty, (specialty) => specialty.doctors, {
    eager: true, // carga las especialidades automáticamente en findOne/find
  })
  @JoinTable({
    name: "doctor_specialties",
    joinColumn: { name: "doctor_id", referencedColumnName: "id" },
    inverseJoinColumn: { name: "specialty_id", referencedColumnName: "id" },
  })
  specialties!: Specialty[];

  @CreateDateColumn({ name: "created_at" })
  createdAt!: Date;

  @UpdateDateColumn({ name: "updated_at" })
  updatedAt!: Date;
}
