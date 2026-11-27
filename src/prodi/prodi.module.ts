import { Module } from '@nestjs/common';
import { ProdiService } from './prodi.service.js';
import { ProdiController } from './prodi.controller.js';

@Module({
  controllers: [ProdiController],
  providers: [ProdiService],
})
export class ProdiModule {}
