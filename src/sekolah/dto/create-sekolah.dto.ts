import {
  IsEmail,
  IsLatitude,
  IsLongitude,
  IsNotEmpty,
  IsString,
  Length,
  MaxLength,
} from 'class-validator';

export class CreateSekolahDto {
  @IsString({ message: 'NPSN harus berupa teks' })
  @IsNotEmpty({ message: 'NPSN tidak boleh kosong' })
  @Length(8, 8, { message: 'NPSN harus terdiri dari 8 karakter' })
  npsn: string;

  @IsString({ message: 'Nama sekolah harus berupa teks' })
  @IsNotEmpty({ message: 'Nama sekolah tidak boleh kosong' })
  @MaxLength(150, { message: 'Nama sekolah maksimal 150 karakter' })
  nama: string;

  @IsEmail({}, { message: 'Format email tidak valid' })
  @IsNotEmpty({ message: 'Email tidak boleh kosong' })
  email: string;

  @IsString({ message: 'Alamat harus berupa teks' })
  @IsNotEmpty({ message: 'Alamat tidak boleh kosong' })
  alamat: string;

  @IsString({ message: 'Nomor telepon harus berupa teks' })
  @IsNotEmpty({ message: 'Nomor telepon tidak boleh kosong' })
  @MaxLength(20, { message: 'Nomor telepon maksimal 20 karakter' })
  telepon: string;

  @IsString({ message: 'Nama kepala sekolah harus berupa teks' })
  @IsNotEmpty({ message: 'Nama kepala sekolah tidak boleh kosong' })
  @MaxLength(100, { message: 'Nama kepala sekolah maksimal 100 karakter' })
  namaKepsek: string;

  @IsLatitude({ message: 'Format latitude tidak valid' })
  @IsNotEmpty({ message: 'Latitude tidak boleh kosong' })
  latitude: string;

  @IsLongitude({ message: 'Format longitude tidak valid' })
  @IsNotEmpty({ message: 'Longitude tidak boleh kosong' })
  longitude: string;
}
