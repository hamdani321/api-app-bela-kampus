import { PartialType } from '@nestjs/mapped-types';
import { CreateTahunAjaranDto } from './create-tahun-ajaran.dto.js';

export class UpdateTahunAjaranDto extends PartialType(CreateTahunAjaranDto) {}
