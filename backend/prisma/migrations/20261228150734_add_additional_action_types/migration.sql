/*
  Warnings:

  - The values [USER,GEOTIFF_FILE,GEOJSON_FILE] on the enum `EntityType` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "ActivityAction" ADD VALUE 'FILE_DELETED';
ALTER TYPE "ActivityAction" ADD VALUE 'ACCESS_REVOKED';
ALTER TYPE "ActivityAction" ADD VALUE 'ROLE_CHANGE';

-- AlterEnum
BEGIN;
CREATE TYPE "EntityType_new" AS ENUM ('USERS', 'GEOTIFF_FILES', 'GEOJSON_FILES');
ALTER TABLE "ActivityLog" ALTER COLUMN "entityType" TYPE "EntityType_new" USING ("entityType"::text::"EntityType_new");
ALTER TYPE "EntityType" RENAME TO "EntityType_old";
ALTER TYPE "EntityType_new" RENAME TO "EntityType";
DROP TYPE "public"."EntityType_old";
COMMIT;

-- AlterTable
ALTER TABLE "ActivityLog" ALTER COLUMN "entityType" DROP NOT NULL,
ALTER COLUMN "entityId" DROP NOT NULL;
