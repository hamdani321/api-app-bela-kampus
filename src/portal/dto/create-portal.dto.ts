import { IsDateString, IsNotEmpty, IsString, Validate } from 'class-validator';
import { IsAfterDate } from '../../common/validators/is-after-date.validator.js';

export class CreatePortalDto {
  @IsString()
  @IsNotEmpty({ message: 'Tahun ajaran wajib dipilih' })
  tahun_ajaran_id: string;

  @IsDateString({}, { message: 'Waktu mulai harus berupa tanggal yang valid' })
  @IsNotEmpty({ message: 'Waktu mulai wajib diisi' })
  waktu_mulai: string;

  @IsDateString(
    {},
    { message: 'Waktu selesai harus berupa tanggal yang valid' },
  )
  @IsNotEmpty({ message: 'Waktu selesai wajib diisi' })
  @Validate(IsAfterDate, ['waktu_mulai'], {
    message: 'Waktu selesai tidak boleh lebih awal dari waktu mulai',
  })
  waktu_selesai: string;

  @IsString()
  @IsNotEmpty({ message: 'Status wajib dipilih' })
  status: string;
}
