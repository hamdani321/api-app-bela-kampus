import {
  IsNotEmpty,
  IsString,
  IsUUID,
  IsUrl,
  MaxLength,
  Matches,
} from 'class-validator';

export class CreateReportDto {
  @IsNotEmpty({ message: 'Registrasi ID wajib diisi' })
  @IsUUID('4', { message: 'Registrasi ID harus berupa UUID yang valid' })
  registrasi_id: string;

  @IsNotEmpty({ message: 'Nama PIC wajib diisi' })
  @IsString({ message: 'Nama PIC harus berupa teks' })
  @MaxLength(100, { message: 'Nama PIC maksimal 100 karakter' })
  nama_pic: string;

  @IsNotEmpty({ message: 'Nomor HP PIC wajib diisi' })
  @IsString({ message: 'Nomor HP harus berupa teks' })
  @Matches(/^(08\d{8,13}|628\d{8,13}|\+628\d{8,13})$/, {
    message: 'Nomor HP harus berupa nomor Indonesia yang valid',
  })
  nomor_hp_pic: string;

  @IsNotEmpty({ message: 'Link video wajib diisi' })
  @IsString({ message: 'Link video harus berupa teks' })
  @IsUrl(
    { protocols: ['http', 'https'], require_protocol: true },
    { message: 'Link video harus berupa URL yang valid' },
  )
  link_video: string;

  @IsNotEmpty({ message: 'Deskripsi wajib diisi' })
  @IsString({ message: 'Deskripsi harus berupa teks' })
  @MaxLength(2000, { message: 'Deskripsi maksimal 2000 karakter' })
  deskripsi: string;
}
