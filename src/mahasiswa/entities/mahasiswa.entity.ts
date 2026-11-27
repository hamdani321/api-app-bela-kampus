import { JenisKelamin } from '../../generated/prisma/enums.js';

export class Mahasiswa {
  id: string;
  nama: string;
  email: string;
  nim: string;
  kode_prodi: string;
  kode_kelas: string;
  jenis_kelamin: JenisKelamin;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}
