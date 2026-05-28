import { Repository } from "typeorm";
import { Doctor } from "./entities/doctor.entity";
import { Specialty } from "../specialties/entities/specialty.entity";
import { CreateDoctorDto } from "./dto/create-doctor.dto";
import { UpdateDoctorDto } from "./dto/update-doctor.dto";
import { UserServiceClient } from "../common/http/user-service.client";
export declare class DoctorsService {
    private readonly doctorRepository;
    private readonly specialtyRepository;
    private readonly userServiceClient;
    private readonly logger;
    constructor(doctorRepository: Repository<Doctor>, specialtyRepository: Repository<Specialty>, userServiceClient: UserServiceClient);
    findAll(): Promise<Doctor[]>;
    findOne(id: string): Promise<Doctor>;
    findByUserId(userId: string): Promise<Doctor>;
    findBySpecialty(specialtyId: string): Promise<Doctor[]>;
    create(dto: CreateDoctorDto, requesterId: string): Promise<Doctor>;
    update(id: string, dto: UpdateDoctorDto): Promise<Doctor>;
    deactivate(id: string): Promise<Doctor>;
    addSpecialty(doctorId: string, specialtyId: string): Promise<Doctor>;
    removeSpecialty(doctorId: string, specialtyId: string): Promise<Doctor>;
}
