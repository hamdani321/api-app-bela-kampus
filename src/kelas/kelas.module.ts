import { Module } from '@nestjs/common';
import { KelasService } from './kelas.service.js';
import { KelasController } from './kelas.controller.js';

@Module({
  controllers: [KelasController],
  providers: [KelasService],
})
export class KelasModule {}
