import { DoctorsService } from "./doctors.service";
import { CreateDoctorDto } from "./dto/create-doctor.dto";
import { UpdateDoctorDto } from "./dto/update-doctor.dto";
import { GatewayUser } from "../common/decorators/gateway-user.decorator";
export declare class DoctorsController {
    private readonly doctorsService;
    constructor(doctorsService: DoctorsService);
    findAll(): Promise<import("./entities/doctor.entity").Doctor[]>;
    findMe(user: GatewayUser): Promise<import("./entities/doctor.entity").Doctor>;
    findBySpecialty(specialtyId: string): Promise<import("./entities/doctor.entity").Doctor[]>;
    findOne(id: string): Promise<import("./entities/doctor.entity").Doctor>;
    create(dto: CreateDoctorDto, user: GatewayUser): Promise<import("./entities/doctor.entity").Doctor>;
    update(id: string, dto: UpdateDoctorDto): Promise<import("./entities/doctor.entity").Doctor>;
    addSpecialty(id: string, specialtyId: string): Promise<import("./entities/doctor.entity").Doctor>;
    removeSpecialty(id: string, specialtyId: string): Promise<import("./entities/doctor.entity").Doctor>;
    deactivate(id: string): Promise<import("./entities/doctor.entity").Doctor>;
}
