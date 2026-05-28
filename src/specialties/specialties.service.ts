// src/specialties/specialties.service.ts
import {
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Specialty } from "./entities/specialty.entity";
import { CreateSpecialtyDto } from "./dto/create-specialty.dto";
import { UpdateSpecialtyDto } from "./dto/update-specialty.dto";

@Injectable()
export class SpecialtiesService {
  private readonly logger = new Logger(SpecialtiesService.name);

  constructor(
    @InjectRepository(Specialty)
    private readonly specialtyRepository: Repository<Specialty>,
  ) {}

  async findAll(): Promise<Specialty[]> {
    return this.specialtyRepository.find({ order: { name: "ASC" } });
  }

  async findOne(id: string): Promise<Specialty> {
    const specialty = await this.specialtyRepository.findOne({ where: { id } });
    if (!specialty)
      throw new NotFoundException(`Especialidad ${id} no encontrada`);
    return specialty;
  }

  async create(dto: CreateSpecialtyDto): Promise<Specialty> {
    const existing = await this.specialtyRepository.findOne({
      where: { name: dto.name },
    });
    if (existing)
      throw new ConflictException(`La especialidad '${dto.name}' ya existe`);

    const specialty = this.specialtyRepository.create(dto);
    const saved = await this.specialtyRepository.save(specialty);
    this.logger.log(`Especialidad creada: ${saved.name}`);
    return saved;
  }

  async update(id: string, dto: UpdateSpecialtyDto): Promise<Specialty> {
    const specialty = await this.findOne(id);
    Object.assign(specialty, dto);
    return this.specialtyRepository.save(specialty);
  }

  async remove(id: string): Promise<void> {
    const specialty = await this.specialtyRepository.findOne({
      where: { id },
      relations: ["doctors"],
    });
    if (!specialty)
      throw new NotFoundException(`Especialidad ${id} no encontrada`);

    if (specialty.doctors && specialty.doctors.length > 0) {
      throw new ConflictException(
        `No se puede eliminar la especialidad '${specialty.name}' porque tiene médicos asignados`,
      );
    }

    await this.specialtyRepository.remove(specialty);
    this.logger.log(`Especialidad eliminada: ${specialty.name}`);
  }
}
