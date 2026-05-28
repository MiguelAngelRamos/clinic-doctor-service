import { Specialty } from "../../specialties/entities/specialty.entity";
export declare class Doctor {
    id: string;
    userId: string;
    firstName: string;
    lastName: string;
    licenseNumber: string;
    phone: string | null;
    bio: string | null;
    consultationFee: number | null;
    isActive: boolean;
    specialties: Specialty[];
    createdAt: Date;
    updatedAt: Date;
}
