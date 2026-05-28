import { Repository } from "typeorm";
import { Specialty } from "./entities/specialty.entity";
import { CreateSpecialtyDto } from "./dto/create-specialty.dto";
import { UpdateSpecialtyDto } from "./dto/update-specialty.dto";
export declare class SpecialtiesService {
    private readonly specialtyRepository;
    private readonly logger;
    constructor(specialtyRepository: Repository<Specialty>);
    findAll(): Promise<Specialty[]>;
    findOne(id: string): Promise<Specialty>;
    create(dto: CreateSpecialtyDto): Promise<Specialty>;
    update(id: string, dto: UpdateSpecialtyDto): Promise<Specialty>;
    remove(id: string): Promise<void>;
}
