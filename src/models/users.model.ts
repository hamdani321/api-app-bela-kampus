import { role_users } from '../generated/prisma/client.js';
import { Mahasiswa } from '../mahasiswa/entities/mahasiswa.entity.js';

export interface UserTokenPayload {
  id: string;
  email: string;
  name: string;
  roles: role_users[];
  mahasiswa?: Mahasiswa | null;
}
