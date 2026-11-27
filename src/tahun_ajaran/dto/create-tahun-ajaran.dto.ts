import { Type } from 'class-transformer';
import { IsIn, IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateTahunAjaranDto {
  @IsString({ message: 'Nama harus berupa string' })
  @IsNotEmpty({ message: 'Nama tidak boleh kosong' })
  nama: string;

  @IsNumber({}, { message: 'Tahun harus berupa angka' })
  @IsNotEmpty({ message: 'Tahun tidak boleh kosong' })
  @Type(() => Number)
  tahun: number;

  @IsString({ message: 'Tipe harus berupa string' })
  @IsNotEmpty({ message: 'Tipe tidak boleh kosong' })
  @IsIn(['GANJIL', 'GENAP'], {
    message: 'Tipe hanya boleh bernilai GANJIL atau GENAP',
  })
  tipe: string;
}
