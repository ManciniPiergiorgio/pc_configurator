/*
  Warnings:

  - Made the column `familyId` on table `Build` required. This step will fail if there are existing NULL values in that column.
  - Made the column `brand` on table `Component` required. This step will fail if there are existing NULL values in that column.
  - Made the column `familyId` on table `Component` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "Build" DROP CONSTRAINT "Build_familyId_fkey";

-- DropForeignKey
ALTER TABLE "Component" DROP CONSTRAINT "Component_familyId_fkey";

-- AlterTable
ALTER TABLE "Build" ALTER COLUMN "familyId" SET NOT NULL;

-- AlterTable
ALTER TABLE "Component" ALTER COLUMN "brand" SET NOT NULL,
ALTER COLUMN "familyId" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "Component" ADD CONSTRAINT "Component_familyId_fkey" FOREIGN KEY ("familyId") REFERENCES "PCFamily"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Build" ADD CONSTRAINT "Build_familyId_fkey" FOREIGN KEY ("familyId") REFERENCES "PCFamily"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
