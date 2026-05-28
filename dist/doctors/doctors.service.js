"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var DoctorsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.DoctorsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const doctor_entity_1 = require("./entities/doctor.entity");
const specialty_entity_1 = require("../specialties/entities/specialty.entity");
const user_service_client_1 = require("../common/http/user-service.client");
let DoctorsService = DoctorsService_1 = class DoctorsService {
    doctorRepository;
    specialtyRepository;
    userServiceClient;
    logger = new common_1.Logger(DoctorsService_1.name);
    constructor(doctorRepository, specialtyRepository, userServiceClient) {
        this.doctorRepository = doctorRepository;
        this.specialtyRepository = specialtyRepository;
        this.userServiceClient = userServiceClient;
    }
    async findAll() {
        return this.doctorRepository.find({
            where: { isActive: true },
            order: { lastName: "ASC" },
        });
    }
    async findOne(id) {
        const doctor = await this.doctorRepository.findOne({
            where: { id, isActive: true },
        });
        if (!doctor)
            throw new common_1.NotFoundException(`Médico ${id} no encontrado`);
        return doctor;
    }
    async findByUserId(userId) {
        const doctor = await this.doctorRepository.findOne({
            where: { userId, isActive: true },
        });
        if (!doctor) {
            throw new common_1.NotFoundException(`No existe perfil de médico para el usuario ${userId}`);
        }
        return doctor;
    }
    async findBySpecialty(specialtyId) {
        return this.doctorRepository
            .createQueryBuilder("doctor")
            .innerJoin("doctor.specialties", "specialty")
            .where("specialty.id = :specialtyId", { specialtyId })
            .andWhere("doctor.isActive = true")
            .getMany();
    }
    async create(dto, requesterId) {
        this.logger.log(`Verificando userId ${requesterId} en user-service`);
        const userCheck = await this.userServiceClient.verifyUserExists(requesterId);
        if (!userCheck.exists) {
            throw new common_1.BadRequestException(`El usuario ${requesterId} no existe o está inactivo`);
        }
        if (userCheck.role !== "doctor") {
            throw new common_1.BadRequestException("Solo los usuarios con rol doctor pueden tener perfil médico");
        }
        const existingLicense = await this.doctorRepository.findOne({
            where: { licenseNumber: dto.licenseNumber },
        });
        if (existingLicense) {
            throw new common_1.ConflictException(`El número de licencia ${dto.licenseNumber} ya está registrado`);
        }
        const existingDoctor = await this.doctorRepository.findOne({
            where: { userId: requesterId },
        });
        if (existingDoctor) {
            throw new common_1.ConflictException(`Ya existe un perfil de médico para el usuario ${requesterId}`);
        }
        const doctor = this.doctorRepository.create({
            ...dto,
            userId: requesterId,
            specialties: [],
        });
        const saved = await this.doctorRepository.save(doctor);
        this.logger.log(`Perfil de médico creado: ${saved.id} para userId ${requesterId}`);
        return saved;
    }
    async update(id, dto) {
        const doctor = await this.findOne(id);
        Object.assign(doctor, dto);
        return this.doctorRepository.save(doctor);
    }
    async deactivate(id) {
        const doctor = await this.doctorRepository.findOne({ where: { id } });
        if (!doctor)
            throw new common_1.NotFoundException(`Médico ${id} no encontrado`);
        doctor.isActive = false;
        const deactivated = await this.doctorRepository.save(doctor);
        this.logger.log(`Médico desactivado: ${deactivated.id}`);
        return deactivated;
    }
    async addSpecialty(doctorId, specialtyId) {
        const doctor = await this.doctorRepository.findOne({
            where: { id: doctorId },
            relations: ["specialties"],
        });
        if (!doctor)
            throw new common_1.NotFoundException(`Médico ${doctorId} no encontrado`);
        const specialty = await this.specialtyRepository.findOne({
            where: { id: specialtyId },
        });
        if (!specialty)
            throw new common_1.NotFoundException(`Especialidad ${specialtyId} no encontrada`);
        const alreadyAssigned = doctor.specialties.some((s) => s.id === specialtyId);
        if (alreadyAssigned) {
            throw new common_1.ConflictException("Esta especialidad ya está asignada al médico");
        }
        doctor.specialties.push(specialty);
        const updated = await this.doctorRepository.save(doctor);
        this.logger.log(`Especialidad ${specialty.name} asignada al médico ${doctorId}`);
        return updated;
    }
    async removeSpecialty(doctorId, specialtyId) {
        const doctor = await this.doctorRepository.findOne({
            where: { id: doctorId },
            relations: ["specialties"],
        });
        if (!doctor)
            throw new common_1.NotFoundException(`Médico ${doctorId} no encontrado`);
        doctor.specialties = doctor.specialties.filter((s) => s.id !== specialtyId);
        return this.doctorRepository.save(doctor);
    }
};
exports.DoctorsService = DoctorsService;
exports.DoctorsService = DoctorsService = DoctorsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(doctor_entity_1.Doctor)),
    __param(1, (0, typeorm_1.InjectRepository)(specialty_entity_1.Specialty)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        user_service_client_1.UserServiceClient])
], DoctorsService);
//# sourceMappingURL=doctors.service.js.map