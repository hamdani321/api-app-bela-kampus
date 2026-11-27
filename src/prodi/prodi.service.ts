import { Injectable } from '@nestjs/common';
import { CreateProdiDto } from './dto/create-prodi.dto.js';
import { UpdateProdiDto } from './dto/update-prodi.dto.js';
import { PrismaClientService } from '../common/prisma.client.service.js';

@Injectable()
export class ProdiService {
  constructor(private prismasClientService: PrismaClientService) {}
  create(createProdiDto: CreateProdiDto) {
    return 'This action adds a new prodi';
  }

  async findAll() {
    const prodi = await this.prismasClientService.prodi.findMany();
    return {
      message: 'Berhasil ambil data prodi!',
      data: prodi,
    };
    // return `This action returns all prodi`;
  }

  findOne(id: number) {
    return `This action returns a #${id} prodi`;
  }

  update(id: number, updateProdiDto: UpdateProdiDto) {
    return `This action updates a #${id} prodi`;
  }

  remove(id: number) {
    return `This action removes a #${id} prodi`;
  }
}
