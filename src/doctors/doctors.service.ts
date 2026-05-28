// src/doctors/doctors.service.ts
import {
  BadRequestException,
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Doctor } from "./entities/doctor.entity";
import { Specialty } from "../specialties/entities/specialty.entity";
import { CreateDoctorDto } from "./dto/create-doctor.dto";
import { UpdateDoctorDto } from "./dto/update-doctor.dto";
import { UserServiceClient } from "../common/http/user-service.client";

@Injectable()
export class DoctorsService {
  private readonly logger = new Logger(DoctorsService.name);

  constructor(
    @InjectRepository(Doctor)
    private readonly doctorRepository: Repository<Doctor>,
    @InjectRepository(Specialty)
    private readonly specialtyRepository: Repository<Specialty>,
    private readonly userServiceClient: UserServiceClient,
  ) {}

  // findAll — cualquier usuario autenticado puede ver el directorio de médicos
  async findAll(): Promise<Doctor[]> {
    return this.doctorRepository.find({
      where: { isActive: true },
      order: { lastName: "ASC" },
    });
  }

  // findOne — directorio público para usuarios autenticados
  async findOne(id: string): Promise<Doctor> {
    const doctor = await this.doctorRepository.findOne({
      where: { id, isActive: true },
    });
    if (!doctor) throw new NotFoundException(`Médico ${id} no encontrado`);
    return doctor;
  }

  // findByUserId — el médico busca su propio perfil
  async findByUserId(userId: string): Promise<Doctor> {
    const doctor = await this.doctorRepository.findOne({
      where: { userId, isActive: true },
    });
    if (!doctor) {
      throw new NotFoundException(
        `No existe perfil de médico para el usuario ${userId}`,
      );
    }
    return doctor;
  }

  // findBySpecialty — buscar médicos por especialidad
  async findBySpecialty(specialtyId: string): Promise<Doctor[]> {
    return this.doctorRepository
      .createQueryBuilder("doctor")
      .innerJoin("doctor.specialties", "specialty")
      .where("specialty.id = :specialtyId", { specialtyId })
      .andWhere("doctor.isActive = true")
      .getMany();
  }

  // create — verifica que el userId existe y tiene rol 'doctor' en user-service
  async create(dto: CreateDoctorDto, requesterId: string): Promise<Doctor> {
    // ── HTTP REST a user-service ──────────────────────────────
    this.logger.log(`Verificando userId ${requesterId} en user-service`);
    const userCheck =
      await this.userServiceClient.verifyUserExists(requesterId);

    if (!userCheck.exists) {
      throw new BadRequestException(
        `El usuario ${requesterId} no existe o está inactivo`,
      );
    }

    if (userCheck.role !== "doctor") {
      throw new BadRequestException(
        "Solo los usuarios con rol doctor pueden tener perfil médico",
      );
    }
    // ─────────────────────────────────────────────────────────

    // Verificar unicidad del número de licencia
    const existingLicense = await this.doctorRepository.findOne({
      where: { licenseNumber: dto.licenseNumber },
    });
    if (existingLicense) {
      throw new ConflictException(
        `El número de licencia ${dto.licenseNumber} ya está registrado`,
      );
    }

    // Verificar que no existe ya un perfil para este usuario
    const existingDoctor = await this.doctorRepository.findOne({
      where: { userId: requesterId },
    });
    if (existingDoctor) {
      throw new ConflictException(
        `Ya existe un perfil de médico para el usuario ${requesterId}`,
      );
    }

    const doctor = this.doctorRepository.create({
      ...dto,
      userId: requesterId,
      specialties: [],
    });

    const saved = await this.doctorRepository.save(doctor);
    this.logger.log(
      `Perfil de médico creado: ${saved.id} para userId ${requesterId}`,
    );
    return saved;
  }

  async update(id: string, dto: UpdateDoctorDto): Promise<Doctor> {
    const doctor = await this.findOne(id);
    Object.assign(doctor, dto);
    return this.doctorRepository.save(doctor);
  }

  async deactivate(id: string): Promise<Doctor> {
    const doctor = await this.doctorRepository.findOne({ where: { id } });
    if (!doctor) throw new NotFoundException(`Médico ${id} no encontrado`);
    doctor.isActive = false;
    const deactivated = await this.doctorRepository.save(doctor);
    this.logger.log(`Médico desactivado: ${deactivated.id}`);
    // TODO: publicar evento doctor.deactivated a RabbitMQ
    // appointment-service lo escucha para cancelar citas futuras
    return deactivated;
  }

  // addSpecialty — asigna una especialidad a un médico (ManyToMany)
  async addSpecialty(doctorId: string, specialtyId: string): Promise<Doctor> {
    const doctor = await this.doctorRepository.findOne({
      where: { id: doctorId },
      relations: ["specialties"],
    });
    if (!doctor)
      throw new NotFoundException(`Médico ${doctorId} no encontrado`);

    const specialty = await this.specialtyRepository.findOne({
      where: { id: specialtyId },
    });
    if (!specialty)
      throw new NotFoundException(`Especialidad ${specialtyId} no encontrada`);

    const alreadyAssigned = doctor.specialties.some(
      (s) => s.id === specialtyId,
    );
    if (alreadyAssigned) {
      throw new ConflictException(
        "Esta especialidad ya está asignada al médico",
      );
    }

    doctor.specialties.push(specialty);
    const updated = await this.doctorRepository.save(doctor);
    this.logger.log(
      `Especialidad ${specialty.name} asignada al médico ${doctorId}`,
    );
    return updated;
  }

  // removeSpecialty — desasigna una especialidad de un médico
  async removeSpecialty(
    doctorId: string,
    specialtyId: string,
  ): Promise<Doctor> {
    const doctor = await this.doctorRepository.findOne({
      where: { id: doctorId },
      relations: ["specialties"],
    });
    if (!doctor)
      throw new NotFoundException(`Médico ${doctorId} no encontrado`);

    doctor.specialties = doctor.specialties.filter((s) => s.id !== specialtyId);
    return this.doctorRepository.save(doctor);
  }
}
