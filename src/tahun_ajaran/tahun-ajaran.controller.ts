import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { TahunAjaranService } from './tahun-ajaran.service.js';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard.js';
import { CreateTahunAjaranDto } from './dto/create-tahun-ajaran.dto.js';

@Controller('/api/tahun-ajaran')
export class TahunAjaranController {
  constructor(private tahunAjaranService: TahunAjaranService) {}
  //   @UseGuards(JwtAuthGuard)
  @Get()
  findAll() {
    return this.tahunAjaranService.tahunAjaran();
  }

  @Post()
  create(@Body() request: CreateTahunAjaranDto) {
    return this.tahunAjaranService.createTahunAjaran(request);
  }
}
