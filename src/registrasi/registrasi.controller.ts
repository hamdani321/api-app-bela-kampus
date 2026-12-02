import { Controller, Get, Param } from '@nestjs/common';
import { RegistrasiService } from './registrasi.service.js';

@Controller('/api/registrasi')
export class RegistrasiController {
  constructor(private readonly registrasiService: RegistrasiService) {}
  @Get()
  registrasi() {
    return this.registrasiService.registrasi();
  }

  @Get('/:id')
  find(@Param('id') id: string) {
    return this.registrasiService.findRegistrasi(id);
  }
}
