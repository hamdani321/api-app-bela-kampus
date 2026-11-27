import { Body, Controller, Get, Post } from '@nestjs/common';
import { SekolahService } from './sekolah.service.js';
import { CreateSekolahDto } from './dto/create-sekolah.dto.js';
@Controller('/api/sekolah')
export class SekolahController {
  constructor(private sekolahService: SekolahService) {}
  @Get()
  findAll() {
    return this.sekolahService.sekolah();
  }

  @Post()
  create(@Body() sekolah: CreateSekolahDto) {
    return this.sekolahService.createSekolah(sekolah);
  }
}
