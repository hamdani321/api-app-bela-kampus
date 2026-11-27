import { Injectable } from '@nestjs/common';
import { PrismaClientService } from '../common/prisma.client.service.js';
import { MahasiswaResponse } from '../models/mahasiswa.model.js';
import { randomUUID } from 'crypto';
import { JenisKelamin } from '../generated/prisma/enums.js';
import { CreateMahasiswaDto } from './dto/create-mahasiswa.dto.js';

@Injectable()
export class MahasiswaService {
  constructor(private prismaClientService: PrismaClientService) {}
  async mahasiswa() {
    const mahasiswa = await this.prismaClientService.mahasiswa.findMany({
      include: {
        kelas: true,
        prodi: true,
      },
    });
    return new MahasiswaResponse('Berhasil ambil data mahasiswa', mahasiswa);
  }

  async createMahasiswa(requestBody: CreateMahasiswaDto) {
    const mahasiswa = {
      id: randomUUID(),
      nama: requestBody.nama,
      nim: requestBody.nim,
      email: requestBody.email,
      jenis_kelamin:
        requestBody.jenis_kelamin == 'Laki-Laki'
          ? JenisKelamin.LAKI_LAKI
          : JenisKelamin.PEREMPUAN,
      kode_kelas: requestBody.kode_kelas,
      kode_prodi: requestBody.kode_prodi,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    const result = await this.prismaClientService.mahasiswa.create({
      data: mahasiswa,
    });

    return {
      message: 'Berhasil create mahasiswa!',
      data: result,
    };
  }
}
