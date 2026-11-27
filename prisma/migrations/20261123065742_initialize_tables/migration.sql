-- CreateTable
CREATE TABLE `mahasiswa` (
    `id` VARCHAR(100) NOT NULL,
    `nama` VARCHAR(100) NOT NULL,
    `nim` VARCHAR(100) NOT NULL,
    `email` VARCHAR(100) NOT NULL,
    `kode_prodi` VARCHAR(100) NOT NULL,
    `kode_kelas` VARCHAR(100) NOT NULL,
    `jenis_kelamin` ENUM('LAKI_LAKI', 'PEREMPUAN') NOT NULL,
    `createdAt` DATETIME(3) NULL,
    `updatedAt` DATETIME(3) NULL,

    UNIQUE INDEX `mahasiswa_nim_key`(`nim`),
    UNIQUE INDEX `mahasiswa_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `portal` (
    `id` VARCHAR(100) NOT NULL,
    `tahun_ajaran_id` VARCHAR(191) NOT NULL,
    `waktu_mulai` DATETIME(3) NOT NULL,
    `waktu_selesai` DATETIME(3) NOT NULL,
    `status` ENUM('AKTIF', 'NONAKTIF') NOT NULL,
    `createdAt` DATETIME(3) NULL,
    `updatedAt` DATETIME(3) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `kelas` (
    `id` VARCHAR(100) NOT NULL,
    `kode_kelas` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(100) NOT NULL,
    `prodi_id` VARCHAR(100) NOT NULL,
    `dosen_id` VARCHAR(100) NOT NULL,
    `createdAt` DATETIME(3) NULL,
    `updatedAt` DATETIME(3) NULL,

    UNIQUE INDEX `kelas_kode_kelas_key`(`kode_kelas`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `prodi` (
    `id` VARCHAR(100) NOT NULL,
    `kode_prodi` VARCHAR(191) NOT NULL,
    `nama` VARCHAR(100) NOT NULL,
    `singkatan` VARCHAR(100) NOT NULL,
    `jenjang` VARCHAR(100) NOT NULL,
    `kaprodi` VARCHAR(100) NOT NULL,
    `createdAt` DATETIME(3) NULL,
    `updatedAt` DATETIME(3) NULL,

    UNIQUE INDEX `prodi_kode_prodi_key`(`kode_prodi`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `registrasi` (
    `id` VARCHAR(100) NOT NULL,
    `portal_id` VARCHAR(191) NOT NULL,
    `sekolah_id` VARCHAR(191) NOT NULL,
    `nim_mahasiswa` VARCHAR(191) NOT NULL,
    `tipe` ENUM('INDIVIDU', 'KELOMPOK') NOT NULL,
    `status` ENUM('Pending', 'Approve') NOT NULL,
    `createdAt` DATETIME(3) NULL,
    `updatedAt` DATETIME(3) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `registrasi_anggota` (
    `id` VARCHAR(100) NOT NULL,
    `registrasi_id` VARCHAR(191) NOT NULL,
    `portal_id` VARCHAR(191) NOT NULL,
    `nim_mahasiswa` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NULL,
    `updatedAt` DATETIME(3) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `report_kegiatan` (
    `id` VARCHAR(100) NOT NULL,
    `registrasi_id` VARCHAR(191) NOT NULL,
    `nim_mahasiswa` VARCHAR(191) NOT NULL,
    `nama_pic` VARCHAR(100) NOT NULL,
    `nomor_hp_pic` VARCHAR(100) NOT NULL,
    `foto` VARCHAR(100) NOT NULL,
    `video` VARCHAR(100) NOT NULL,
    `deskripsi` TEXT NOT NULL,
    `createdAt` DATETIME(3) NULL,
    `updatedAt` DATETIME(3) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `sekolah` (
    `id` VARCHAR(100) NOT NULL,
    `npsn` VARCHAR(100) NOT NULL,
    `nama` VARCHAR(100) NOT NULL,
    `email` VARCHAR(100) NOT NULL,
    `alamat` VARCHAR(100) NOT NULL,
    `telepon` VARCHAR(100) NOT NULL,
    `latitude` VARCHAR(100) NOT NULL,
    `longitude` VARCHAR(100) NOT NULL,
    `namaKepsek` VARCHAR(100) NULL,
    `createdAt` DATETIME(3) NULL,
    `updatedAt` DATETIME(3) NULL,

    UNIQUE INDEX `sekolah_npsn_key`(`npsn`),
    UNIQUE INDEX `sekolah_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `tahun_ajaran` (
    `id` VARCHAR(100) NOT NULL,
    `nama` VARCHAR(100) NOT NULL,
    `tahun` INTEGER NOT NULL DEFAULT 0,
    `jenis` ENUM('Ganjil', 'Genap') NOT NULL,
    `createdAt` DATETIME(3) NULL,
    `updatedAt` DATETIME(3) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `users` (
    `id` VARCHAR(100) NOT NULL,
    `name` VARCHAR(100) NOT NULL,
    `email` VARCHAR(100) NOT NULL,
    `password` VARCHAR(100) NOT NULL,

    UNIQUE INDEX `users_email_key`(`email`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `role_users` (
    `id` VARCHAR(100) NOT NULL,
    `user_id` VARCHAR(191) NOT NULL,
    `role` ENUM('ADMIN', 'MAHASISWA') NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `mahasiswa` ADD CONSTRAINT `mahasiswa_kode_kelas_fkey` FOREIGN KEY (`kode_kelas`) REFERENCES `kelas`(`kode_kelas`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `mahasiswa` ADD CONSTRAINT `mahasiswa_kode_prodi_fkey` FOREIGN KEY (`kode_prodi`) REFERENCES `prodi`(`kode_prodi`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `mahasiswa` ADD CONSTRAINT `mahasiswa_email_fkey` FOREIGN KEY (`email`) REFERENCES `users`(`email`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `portal` ADD CONSTRAINT `portal_tahun_ajaran_id_fkey` FOREIGN KEY (`tahun_ajaran_id`) REFERENCES `tahun_ajaran`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `registrasi` ADD CONSTRAINT `registrasi_portal_id_fkey` FOREIGN KEY (`portal_id`) REFERENCES `portal`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `registrasi` ADD CONSTRAINT `registrasi_nim_mahasiswa_fkey` FOREIGN KEY (`nim_mahasiswa`) REFERENCES `mahasiswa`(`nim`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `registrasi` ADD CONSTRAINT `registrasi_sekolah_id_fkey` FOREIGN KEY (`sekolah_id`) REFERENCES `sekolah`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `registrasi_anggota` ADD CONSTRAINT `registrasi_anggota_registrasi_id_fkey` FOREIGN KEY (`registrasi_id`) REFERENCES `registrasi`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `registrasi_anggota` ADD CONSTRAINT `registrasi_anggota_nim_mahasiswa_fkey` FOREIGN KEY (`nim_mahasiswa`) REFERENCES `mahasiswa`(`nim`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `role_users` ADD CONSTRAINT `role_users_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
