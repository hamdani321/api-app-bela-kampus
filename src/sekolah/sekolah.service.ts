import { Injectable } from '@nestjs/common';
import { PrismaClientService } from '../common/prisma.client.service.js';
// import { SekolahRequest, SekolahResponse } from '../models/sekolah.model.js';
import { randomUUID } from 'crypto';
import { CreateSekolahDto } from './dto/create-sekolah.dto.js';
@Injectable()
export class SekolahService {
  constructor(private prismaClientService: PrismaClientService) {}

  async sekolah() {
    const dataSekolah = await this.prismaClientService.sekolah.findMany();
    // return new SekolahResponse('Data sekolah ditemukan', dataSekolah);
    return {
      message: 'Berhasil ambil data sekolah!',
      data: dataSekolah,
    };
  }

  async createSekolah(sekolah: CreateSekolahDto) {
    const sekolahResult = await this.prismaClientService.sekolah.create({
      data: {
        id: randomUUID(),
        nama: sekolah.nama,
        npsn: sekolah.npsn,
        email: sekolah.email,
        alamat: sekolah.alamat,
        telepon: sekolah.telepon,
        namaKepsek: sekolah.namaKepsek,
        latitude: sekolah.latitude,
        longitude: sekolah.longitude,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    });
    return {
      message: 'Berhasil tambah sekolah!',
      data: sekolahResult,
    };
  }
}
