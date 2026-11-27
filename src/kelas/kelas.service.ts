import { Injectable } from '@nestjs/common';
import { CreateKelasDto } from './dto/create-kelas.dto.js';
import { UpdateKelasDto } from './dto/update-kelas.dto.js';
import { PrismaClientService } from '../common/prisma.client.service.js';

@Injectable()
export class KelasService {
  constructor(private prismaClientService: PrismaClientService) {}
  create(createKelaDto: CreateKelasDto) {
    return 'create kelas';
  }

  async findAll() {
    const kelas = await this.prismaClientService.kelas.findMany({
      include: {
        prodi: true,
      },
    });
    console.log(kelas);

    return {
      message: 'Berhasil ambil data kelas!',
      data: kelas,
    };
  }

  findOne(id: number) {
    return `This action returns a #${id} kela`;
  }

  update(id: number, updateKelaDto: UpdateKelasDto) {
    return `This action updates a #${id} kela`;
  }

  remove(id: number) {
    return `This action removes a #${id} kela`;
  }
}
