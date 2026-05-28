// src/specialties/specialties.controller.ts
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
import { SpecialtiesService } from "./specialties.service";
import { CreateSpecialtyDto } from "./dto/create-specialty.dto";
import { UpdateSpecialtyDto } from "./dto/update-specialty.dto";
import { RolesGuard, Roles } from "../common/guards/roles.guard";

// Prefijo: /specialties — gestionado por Kong junto con /doctors
@Controller("specialties")
export class SpecialtiesController {
  constructor(private readonly specialtiesService: SpecialtiesService) {}

  // GET /specialties/health
  @Get("health")
  health() {
    return { status: "ok", service: "clinic-doctor-service" };
  }

  // GET /specialties — cualquier usuario autenticado
  @Get()
  findAll() {
    return this.specialtiesService.findAll();
  }

  // GET /specialties/:id
  @Get(":id")
  findOne(@Param("id", ParseUUIDPipe) id: string) {
    return this.specialtiesService.findOne(id);
  }

  // POST /specialties — solo ADMIN
  @UseGuards(RolesGuard)
  @Roles("admin")
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateSpecialtyDto) {
    return this.specialtiesService.create(dto);
  }

  // PATCH /specialties/:id — solo ADMIN
  @UseGuards(RolesGuard)
  @Roles("admin")
  @Patch(":id")
  update(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: UpdateSpecialtyDto,
  ) {
    return this.specialtiesService.update(id, dto);
  }

  // DELETE /specialties/:id — solo ADMIN
  @UseGuards(RolesGuard)
  @Roles("admin")
  @Delete(":id")
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param("id", ParseUUIDPipe) id: string) {
    return this.specialtiesService.remove(id);
  }
}
