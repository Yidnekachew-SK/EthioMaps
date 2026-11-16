-- CreateTable
CREATE TABLE "GeoJsonFiles" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "originalName" TEXT NOT NULL,
    "type" TEXT NOT NULL DEFAULT 'GeoJson',
    "tableName" TEXT NOT NULL,
    "fileSizeInMb" DECIMAL(65,30) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "GeoJsonFiles_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "GeoJsonFiles_tableName_key" ON "GeoJsonFiles"("tableName");
