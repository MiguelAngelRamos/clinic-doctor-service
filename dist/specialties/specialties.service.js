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
var SpecialtiesService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SpecialtiesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const specialty_entity_1 = require("./entities/specialty.entity");
let SpecialtiesService = SpecialtiesService_1 = class SpecialtiesService {
    specialtyRepository;
    logger = new common_1.Logger(SpecialtiesService_1.name);
    constructor(specialtyRepository) {
        this.specialtyRepository = specialtyRepository;
    }
    async findAll() {
        return this.specialtyRepository.find({ order: { name: "ASC" } });
    }
    async findOne(id) {
        const specialty = await this.specialtyRepository.findOne({ where: { id } });
        if (!specialty)
            throw new common_1.NotFoundException(`Especialidad ${id} no encontrada`);
        return specialty;
    }
    async create(dto) {
        const existing = await this.specialtyRepository.findOne({
            where: { name: dto.name },
        });
        if (existing)
            throw new common_1.ConflictException(`La especialidad '${dto.name}' ya existe`);
        const specialty = this.specialtyRepository.create(dto);
        const saved = await this.specialtyRepository.save(specialty);
        this.logger.log(`Especialidad creada: ${saved.name}`);
        return saved;
    }
    async update(id, dto) {
        const specialty = await this.findOne(id);
        Object.assign(specialty, dto);
        return this.specialtyRepository.save(specialty);
    }
    async remove(id) {
        const specialty = await this.specialtyRepository.findOne({
            where: { id },
            relations: ["doctors"],
        });
        if (!specialty)
            throw new common_1.NotFoundException(`Especialidad ${id} no encontrada`);
        if (specialty.doctors && specialty.doctors.length > 0) {
            throw new common_1.ConflictException(`No se puede eliminar la especialidad '${specialty.name}' porque tiene médicos asignados`);
        }
        await this.specialtyRepository.remove(specialty);
        this.logger.log(`Especialidad eliminada: ${specialty.name}`);
    }
};
exports.SpecialtiesService = SpecialtiesService;
exports.SpecialtiesService = SpecialtiesService = SpecialtiesService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(specialty_entity_1.Specialty)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], SpecialtiesService);
//# sourceMappingURL=specialties.service.js.map