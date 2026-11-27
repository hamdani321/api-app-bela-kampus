import { Mahasiswa } from '../mahasiswa/entities/mahasiswa.entity.js';

export class MahasiswaResponse {
  message: string;
  data: Mahasiswa[];
  constructor(message: string, data: Mahasiswa[]) {
    this.message = message;
    this.data = data;
  }
}
