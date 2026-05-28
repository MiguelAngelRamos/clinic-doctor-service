import { SpecialtiesService } from "./specialties.service";
import { CreateSpecialtyDto } from "./dto/create-specialty.dto";
import { UpdateSpecialtyDto } from "./dto/update-specialty.dto";
export declare class SpecialtiesController {
    private readonly specialtiesService;
    constructor(specialtiesService: SpecialtiesService);
    health(): {
        status: string;
        service: string;
    };
    findAll(): Promise<import("./entities/specialty.entity").Specialty[]>;
    findOne(id: string): Promise<import("./entities/specialty.entity").Specialty>;
    create(dto: CreateSpecialtyDto): Promise<import("./entities/specialty.entity").Specialty>;
    update(id: string, dto: UpdateSpecialtyDto): Promise<import("./entities/specialty.entity").Specialty>;
    remove(id: string): Promise<void>;
}
