import { Doctor } from "../../doctors/entities/doctor.entity";
export declare class Specialty {
    id: string;
    name: string;
    description: string | null;
    doctors: Doctor[];
    createdAt: Date;
    updatedAt: Date;
}
