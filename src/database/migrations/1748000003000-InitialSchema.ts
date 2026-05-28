// src/database/migrations/1748000003000-InitialSchema.ts
import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialSchema1748000003000 implements MigrationInterface {
  name = "InitialSchema1748000003000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`);

    // Tabla de especialidades — catálogo del dominio médico
    await queryRunner.query(`
      CREATE TABLE "specialties" (
        "id"          UUID         NOT NULL DEFAULT uuid_generate_v4(),
        "name"        VARCHAR(100) NOT NULL,
        "description" TEXT,
        "created_at"  TIMESTAMP    NOT NULL DEFAULT now(),
        "updated_at"  TIMESTAMP    NOT NULL DEFAULT now(),
        CONSTRAINT "PK_specialties_id"   PRIMARY KEY ("id"),
        CONSTRAINT "UQ_specialties_name" UNIQUE ("name")
      )
    `);

    // Tabla de médicos
    await queryRunner.query(`
      CREATE TABLE "doctors" (
        "id"               UUID           NOT NULL DEFAULT uuid_generate_v4(),
        "user_id"          UUID           NOT NULL,
        "first_name"       VARCHAR(100)   NOT NULL,
        "last_name"        VARCHAR(100)   NOT NULL,
        "license_number"   VARCHAR(50)    NOT NULL,
        "phone"            VARCHAR(20),
        "bio"              TEXT,
        "consultation_fee" DECIMAL(10,2),
        "is_active"        BOOLEAN        NOT NULL DEFAULT true,
        "created_at"       TIMESTAMP      NOT NULL DEFAULT now(),
        "updated_at"       TIMESTAMP      NOT NULL DEFAULT now(),
        CONSTRAINT "PK_doctors_id"             PRIMARY KEY ("id"),
        CONSTRAINT "UQ_doctors_user_id"        UNIQUE ("user_id"),
        CONSTRAINT "UQ_doctors_license_number" UNIQUE ("license_number")
      )
    `);

    // Tabla intermedia ManyToMany: doctor ↔ specialty
    await queryRunner.query(`
      CREATE TABLE "doctor_specialties" (
        "doctor_id"    UUID NOT NULL,
        "specialty_id" UUID NOT NULL,
        CONSTRAINT "PK_doctor_specialties" PRIMARY KEY ("doctor_id", "specialty_id"),
        CONSTRAINT "FK_doctor_specialties_doctor"
          FOREIGN KEY ("doctor_id") REFERENCES "doctors"("id") ON DELETE CASCADE,
        CONSTRAINT "FK_doctor_specialties_specialty"
          FOREIGN KEY ("specialty_id") REFERENCES "specialties"("id") ON DELETE CASCADE
      )
    `);

    await queryRunner.query(
      `CREATE INDEX "IDX_doctors_user_id"   ON "doctors" ("user_id")`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_doctors_is_active" ON "doctors" ("is_active")`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX "IDX_doctors_is_active"`);
    await queryRunner.query(`DROP INDEX "IDX_doctors_user_id"`);
    await queryRunner.query(`DROP TABLE "doctor_specialties"`);
    await queryRunner.query(`DROP TABLE "doctors"`);
    await queryRunner.query(`DROP TABLE "specialties"`);
  }
}
