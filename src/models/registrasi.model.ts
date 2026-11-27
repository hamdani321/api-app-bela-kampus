import { RegistrasiStatus, RegistrasiTipe } from '../generated/prisma/enums.js';

export class Registrasi {
  id: string;
  portal_id: string;
  sekolah_id: string;
  nim_mahasiswa: string;
  tipe: RegistrasiTipe;
  status: RegistrasiStatus;
  createdAt: string;
  updatedAt: string;
}
