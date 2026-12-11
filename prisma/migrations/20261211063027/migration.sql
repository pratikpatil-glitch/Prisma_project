/*
  Warnings:

  - A unique constraint covering the columns `[doctorId,date]` on the table `appointment` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "patient" ADD COLUMN     "deletedAt" TIMESTAMP(3);

-- CreateIndex
CREATE UNIQUE INDEX "appointment_doctorId_date_key" ON "appointment"("doctorId", "date");

-- CreateIndex
CREATE INDEX "patient_name_idx" ON "patient"("name");
