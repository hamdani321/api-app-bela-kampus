import { PartialType } from '@nestjs/mapped-types';
import { CreateProdiDto } from './create-prodi.dto.js';

export class UpdateProdiDto extends PartialType(CreateProdiDto) {}
