import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { PrismaClientService } from '../common/prisma.client.service.js';

@Injectable()
export class RegistrasiService {
  constructor(private prismaClientService: PrismaClientService) {}
  async registrasi() {
    const data = await this.prismaClientService.registrasi.findMany({
      include: {
        mahasiswa: true,
        sekolah: true,
        registrasi_anggota: true,
        portal: {
          include: {
            tahun_ajaran: true,
          },
        },
      },
    });
    return {
      message: 'Berhasil mengambil data registrasi!',
      data: data,
    };
  }
  async findRegistrasi(id: string) {
    const registrasi = await this.prismaClientService.registrasi.findUnique({
      where: {
        id: id,
      },
      include: {
        sekolah: true,
        portal: {
          include: {
            tahun_ajaran: true,
          },
        },
        mahasiswa: {
          include: {
            prodi: true,
          },
        },
        registrasi_anggota: {
          include: {
            mahasiswa: {
              include: {
                prodi: true,
              },
            },
          },
        },
      },
    });

    if (!registrasi) {
      throw new HttpException(
        {
          message: 'Data registrasi tidak ditemukan!',
        },
        HttpStatus.NOT_FOUND,
      );
    }

    return {
      message: 'Berhasil ambil data registrasi!',
      data: registrasi,
    };
  }
}
