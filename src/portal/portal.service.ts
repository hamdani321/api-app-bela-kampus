import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClientService } from '../common/prisma.client.service.js';
import { RegistrasiPortalRequest } from '../models/portal.model.js';
import { UserTokenPayload } from '../models/users.model.js';
import { RegistrasiTipe, StatusPortal } from '../generated/prisma/enums.js';
import { randomUUID } from 'crypto';
import { CreatePortalDto } from './dto/create-portal.dto.js';
import { CreateReportDto } from './dto/create-report.dto.js';

@Injectable()
export class PortalService {
  constructor(private prismaClientService: PrismaClientService) {}

  async portal() {
    const portals = await this.prismaClientService.portal.findMany({
      include: {
        tahun_ajaran: true,
      },
    });
    return {
      message: 'Berhasil mengambil data portal!',
      data: portals,
    };
  }

  async createPortal(request: CreatePortalDto) {
    const portal = await this.prismaClientService.portal.create({
      data: {
        id: randomUUID(),
        tahun_ajaran_id: request.tahun_ajaran_id,
        waktu_mulai: new Date(request.waktu_mulai),
        waktu_selesai: new Date(request.waktu_selesai),
        status:
          request.status == 'AKTIF'
            ? StatusPortal.AKTIF
            : StatusPortal.NONAKTIF,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    });
    return {
      message: 'Berhasil tambah portal!',
      data: portal,
    };
  }
  async register(user: UserTokenPayload, data: RegistrasiPortalRequest) {
    const registrasi = await this.prismaClientService.registrasi.create({
      data: {
        id: randomUUID(),
        portal_id: data.portal_id,
        sekolah_id: data.sekolah_id,
        nim_mahasiswa: user.mahasiswa!.nim,
        tipe:
          data.tipe == 'INDIVIDU'
            ? RegistrasiTipe.INDIVIDU
            : RegistrasiTipe.KELOMPOK,
        status: 'Pending',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    });

    if (data.tipe == 'KELOMPOK') {
      const dataStoreRegisAnggota = data.registrasi_anggota?.map((item) => {
        return {
          id: randomUUID(),
          registrasi_id: registrasi.id,
          portal_id: data.portal_id,
          nim_mahasiswa: item.nim,
          createdAt: new Date(),
          updatedAt: new Date(),
        };
      });
      const registrasiAnggota =
        await this.prismaClientService.registrasi_anggota.createMany({
          data: dataStoreRegisAnggota!,
        });
    }
    return {
      message: 'berhasil registrasi portal!',
      data: registrasi,
    };
  }

  async getDataFormRegistrasi(portalId: string) {
    const portal = await this.prismaClientService.portal.findUnique({
      where: {
        id: portalId,
      },
      include: {
        tahun_ajaran: true,
      },
    });
    const sekolah = await this.prismaClientService.sekolah.findMany({
      orderBy: {
        nama: 'asc',
      },
    });
    const mahasiswa = await this.prismaClientService.mahasiswa.findMany({
      orderBy: {
        nama: 'asc',
      },
    });
    return {
      message: 'Berhasil ambil data portal!',
      data: {
        portal: portal,
        sekolah: sekolah,
        mahasiswa: mahasiswa,
      },
    };
  }

  async getDetailPortal(id: string) {
    const data = await this.prismaClientService.portal.findFirst({
      where: {
        id: id,
      },
      include: {
        tahun_ajaran: true,
        registrasi: {
          include: {
            portal: {
              include: {
                tahun_ajaran: true,
              },
            },
            mahasiswa: true,
            registrasi_anggota: true,
          },
        },
      },
    });
    return {
      message: 'Berhasil ambil data detail portal!',
      data: data,
    };
  }
  async getActivePortal(user: any) {
    const portal = await this.prismaClientService.portal.findFirst({
      where: {
        status: 'AKTIF',
      },
      include: {
        tahun_ajaran: true,
      },
    });
    if (!portal) {
      throw new NotFoundException('Portal tidak ditemukan!');
    }
    const registrasi = await this.prismaClientService.registrasi.findFirst({
      where: {
        nim_mahasiswa: user.mahasiswa.nim,
        portal_id: portal.id,
      },
    });
    const registrasiAnggota =
      await this.prismaClientService.registrasi_anggota.findFirst({
        where: {
          nim_mahasiswa: user.mahasiswa.nim,
          portal_id: portal.id,
        },
      });
    return {
      message: 'Fetch data portal',
      data: {
        portal: portal,
        registrasi: registrasi,
        registrasi_anggota: registrasiAnggota,
      },
    };
  }

  async createReport(
    body: CreateReportDto,
    dataFiles: Express.Multer.File[],
    user: UserTokenPayload,
  ) {
    try {
      const report = await this.prismaClientService.report_kegiatan.create({
        data: {
          id: randomUUID(),
          registrasi_id: body.registrasi_id,
          nim_mahasiswa: user?.mahasiswa?.nim ?? '',
          nama_pic: body.nama_pic,
          nomor_hp_pic: body.nomor_hp_pic,
          deskripsi: body.deskripsi,
          video: body.link_video ?? null,
        },
      });

      const files = await this.prismaClientService.foto_kegiatan.createMany({
        data: dataFiles.map((itemFile) => {
          return {
            id: randomUUID(),
            report_kegiatan_id: report.id,
            path: itemFile.path,
            createdAt: new Date(),
            updatedAt: new Date(),
          };
        }),
      });
      return {
        message: 'Report kegiatan berhasil dibuat!',
        data: {
          report_kegiatan: report,
          files: files,
        },
      };
    } catch (error: any) {}
  }
}
