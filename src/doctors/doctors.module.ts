// src/doctors/doctors.module.ts
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Doctor } from "./entities/doctor.entity";
import { DoctorsService } from "./doctors.service";
import { DoctorsController } from "./doctors.controller";
import { UserServiceClient } from "../common/http/user-service.client";
import { HttpClient } from "../common/http/http-client";
import { SpecialtiesModule } from "../specialties/specialties.module";

@Module({
  imports: [
    TypeOrmModule.forFeature([Doctor]),
    // Importamos SpecialtiesModule para acceder al repo de Specialty
    // en las operaciones ManyToMany (addSpecialty / removeSpecialty)
    SpecialtiesModule,
  ],
  controllers: [DoctorsController],
  providers: [DoctorsService, HttpClient, UserServiceClient],
  exports: [DoctorsService],
})
export class DoctorsModule {}
