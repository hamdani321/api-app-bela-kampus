import {
  IsArray,
  IsIn,
  IsNotEmpty,
  IsString,
  ValidateIf,
  ValidateNested,
  ArrayMinSize,
} from 'class-validator';
import { Type } from 'class-transformer';

export class RegistrasiAnggotaDto {
  @IsString()
  @IsNotEmpty({ message: 'NIM wajib diisi' })
  nim: string;
}

export class RegistrasiPortalDto {
  @IsString()
  @IsNotEmpty({ message: 'Portal ID wajib diisi' })
  portal_id: string;

  @IsString()
  @IsNotEmpty({ message: 'Sekolah ID wajib diisi' })
  sekolah_id: string;

  @IsString()
  @IsNotEmpty({ message: 'Tipe registrasi wajib diisi' })
  @IsIn(['INDIVIDU', 'KELOMPOK'], {
    message: 'Tipe registrasi harus INDIVIDU atau KELOMPOK',
  })
  tipe: string;

  @ValidateIf((o) => o.tipe === 'KELOMPOK')
  @IsArray({ message: 'Registrasi anggota harus berupa array' })
  @ArrayMinSize(1, {
    message: 'Minimal harus ada satu anggota kelompok',
  })
  @ValidateNested({ each: true })
  @Type(() => RegistrasiAnggotaDto)
  registrasi_anggota: RegistrasiAnggotaDto[] | null;
}

// export class RegistrasiPortalDto {
//   portal_id: string;
//   sekolah_id: string;
//   tipe: string;
//   registrasi_anggota: { nim: string }[] | null;
// }
