/*
  Warnings:

  - You are about to drop the column `foto` on the `report_kegiatan` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `report_kegiatan` DROP COLUMN `foto`,
    MODIFY `video` VARCHAR(100) NULL;

-- CreateTable
CREATE TABLE `foto_kegiatan` (
    `id` VARCHAR(100) NOT NULL,
    `report_kegiatan_id` VARCHAR(100) NOT NULL,
    `path` VARCHAR(100) NOT NULL,
    `createdAt` DATETIME(3) NULL,
    `updatedAt` DATETIME(3) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `kelas` ADD CONSTRAINT `kelas_prodi_id_fkey` FOREIGN KEY (`prodi_id`) REFERENCES `prodi`(`kode_prodi`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `report_kegiatan` ADD CONSTRAINT `report_kegiatan_registrasi_id_fkey` FOREIGN KEY (`registrasi_id`) REFERENCES `registrasi`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `foto_kegiatan` ADD CONSTRAINT `foto_kegiatan_report_kegiatan_id_fkey` FOREIGN KEY (`report_kegiatan_id`) REFERENCES `report_kegiatan`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
