import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { KelasService } from './kelas.service.js';
import { CreateKelasDto } from './dto/create-kelas.dto.js';
import { UpdateKelasDto } from './dto/update-kelas.dto.js';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard.js';

@Controller('/api/kelas')
@UseGuards(JwtAuthGuard)
export class KelasController {
  constructor(private readonly kelasService: KelasService) {}

  @Post()
  create(@Body() createKelaDto: CreateKelasDto) {
    return this.kelasService.create(createKelaDto);
  }

  @Get()
  findAll() {
    return this.kelasService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.kelasService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateKelaDto: UpdateKelasDto) {
    return this.kelasService.update(+id, updateKelaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.kelasService.remove(+id);
  }
}
