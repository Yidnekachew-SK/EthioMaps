/*
  Warnings:

  - You are about to drop the column `fileSizeInMb` on the `GeoJsonFiles` table. All the data in the column will be lost.
  - Added the required column `fileSizeInKb` to the `GeoJsonFiles` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "GeoJsonFiles" DROP COLUMN "fileSizeInMb",
ADD COLUMN     "fileSizeInKb" DECIMAL(65,30) NOT NULL;
