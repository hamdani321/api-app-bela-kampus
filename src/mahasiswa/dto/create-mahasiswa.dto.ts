import { IsEmail, IsIn, IsNotEmpty, IsString, Matches } from 'class-validator';
export class CreateMahasiswaDto {
  @IsString({ message: 'Nama harus berupa string' })
  @IsNotEmpty({ message: 'Nama wajib diisi' })
  nama: string;

  @IsEmail({}, { message: 'Format email tidak valid' })
  @IsNotEmpty({ message: 'Email wajib diisi' })
  @Matches(/@students\.poltek-kampar\.ac\.id$/, {
    message: 'Email harus menggunakan domain @students.poltek-kampar.ac.id',
  })
  email: string;

  @IsString({ message: 'NIM harus berupa string' })
  @IsNotEmpty({ message: 'NIM wajib diisi' })
  nim: string;

  @IsString({ message: 'Kode prodi harus berupa string' })
  @IsNotEmpty({ message: 'Kode prodi wajib diisi' })
  kode_prodi: string;

  @IsString({ message: 'Kode kelas harus berupa string' })
  @IsNotEmpty({ message: 'Kode kelas wajib diisi' })
  kode_kelas: string;

  @IsString({ message: 'Jenis kelamin harus berupa string' })
  @IsNotEmpty({ message: 'Jenis kelamin wajib diisi' })
  @IsIn(['Laki-Laki', 'Perempuan'], {
    message: 'Jenis kelamin harus Laki-Laki atau Perempuan',
  })
  jenis_kelamin: string;
}
