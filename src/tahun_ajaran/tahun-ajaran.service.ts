import { Injectable } from '@nestjs/common';
import { PrismaClientService } from '../common/prisma.client.service.js';
import { CreateTahunAjaranDto } from './dto/create-tahun-ajaran.dto.js';
import { randomUUID } from 'crypto';
import { TahunAjaranJenis } from '../generated/prisma/enums.js';

@Injectable()
export class TahunAjaranService {
  constructor(private prismaClientService: PrismaClientService) {}
  async tahunAjaran() {
    const data = await this.prismaClientService.tahun_ajaran.findMany({});
    return {
      message: 'Berhasil ambil data tahun ajaran!',
      data: data,
    };
  }

  async createTahunAjaran(request: CreateTahunAjaranDto) {
    const tahunAjaran = await this.prismaClientService.tahun_ajaran.create({
      data: {
        id: randomUUID(),
        nama: request.nama,
        tahun: request.tahun,
        jenis:
          request.tipe == 'GANJIL'
            ? TahunAjaranJenis.Ganjil
            : TahunAjaranJenis.Genap,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    });

    return {
      message: 'Berhasil simpan tahun ajaran!',
      data: tahunAjaran,
    };
  }
}
