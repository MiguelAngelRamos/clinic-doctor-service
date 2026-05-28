// src/doctors/doctors.controller.ts
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  UseGuards,
} from "@nestjs/common";
import { DoctorsService } from "./doctors.service";
import { CreateDoctorDto } from "./dto/create-doctor.dto";
import { UpdateDoctorDto } from "./dto/update-doctor.dto";
import { RolesGuard, Roles } from "../common/guards/roles.guard";
import {
  CurrentUser,
  GatewayUser,
} from "../common/decorators/gateway-user.decorator";

@Controller("doctors")
export class DoctorsController {
  constructor(private readonly doctorsService: DoctorsService) {}

  // GET /doctors — directorio de médicos activos para cualquier autenticado
  @Get()
  findAll() {
    return this.doctorsService.findAll();
  }

  // GET /doctors/me — el médico ve su propio perfil
  @Get("me")
  findMe(@CurrentUser() user: GatewayUser) {
    return this.doctorsService.findByUserId(user.id);
  }

  // GET /doctors/specialty/:specialtyId — filtrar por especialidad
  @Get("specialty/:specialtyId")
  findBySpecialty(@Param("specialtyId", ParseUUIDPipe) specialtyId: string) {
    return this.doctorsService.findBySpecialty(specialtyId);
  }

  // GET /doctors/:id
  @Get(":id")
  findOne(@Param("id", ParseUUIDPipe) id: string) {
    return this.doctorsService.findOne(id);
  }

  // POST /doctors — el propio médico crea su perfil
  // Verifica en user-service que existe y tiene rol 'doctor'
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateDoctorDto, @CurrentUser() user: GatewayUser) {
    return this.doctorsService.create(dto, user.id);
  }

  // PATCH /doctors/:id — solo ADMIN o el propio médico
  @UseGuards(RolesGuard)
  @Roles("admin", "doctor")
  @Patch(":id")
  update(@Param("id", ParseUUIDPipe) id: string, @Body() dto: UpdateDoctorDto) {
    return this.doctorsService.update(id, dto);
  }

  // POST /doctors/:id/specialties/:specialtyId — asignar especialidad — ADMIN
  @UseGuards(RolesGuard)
  @Roles("admin")
  @Post(":id/specialties/:specialtyId")
  @HttpCode(HttpStatus.OK)
  addSpecialty(
    @Param("id", ParseUUIDPipe) id: string,
    @Param("specialtyId", ParseUUIDPipe) specialtyId: string,
  ) {
    return this.doctorsService.addSpecialty(id, specialtyId);
  }

  // DELETE /doctors/:id/specialties/:specialtyId — desasignar especialidad — ADMIN
  @UseGuards(RolesGuard)
  @Roles("admin")
  @Delete(":id/specialties/:specialtyId")
  @HttpCode(HttpStatus.OK)
  removeSpecialty(
    @Param("id", ParseUUIDPipe) id: string,
    @Param("specialtyId", ParseUUIDPipe) specialtyId: string,
  ) {
    return this.doctorsService.removeSpecialty(id, specialtyId);
  }

  // DELETE /doctors/:id — soft delete — solo ADMIN
  @UseGuards(RolesGuard)
  @Roles("admin")
  @Delete(":id")
  @HttpCode(HttpStatus.NO_CONTENT)
  deactivate(@Param("id", ParseUUIDPipe) id: string) {
    return this.doctorsService.deactivate(id);
  }
}
