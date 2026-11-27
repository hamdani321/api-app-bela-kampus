import { PartialType } from '@nestjs/mapped-types';
import { CreateSekolahDto } from './create-sekolah.dto.js';

export class UpdateSekolahDto extends PartialType(CreateSekolahDto) {}
