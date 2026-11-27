import { Body, Controller, Get, Inject, Post, UseGuards } from '@nestjs/common';
import { MahasiswaService } from './mahasiswa.service.js';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard.js';
import { CreateMahasiswaDto } from './dto/create-mahasiswa.dto.js';

@Controller('/api/mahasiswa')
@UseGuards(JwtAuthGuard)
export class MahasiswaController {
  constructor(private mahasiswaService: MahasiswaService) {}

  @Get()
  findAll() {
    return this.mahasiswaService.mahasiswa();
  }

  @Post()
  create(@Body() requestBody: CreateMahasiswaDto) {
    return this.mahasiswaService.createMahasiswa(requestBody);
  }
}
