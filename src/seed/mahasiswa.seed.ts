import 'dotenv/config';
import { JenisKelamin } from '../generated/prisma/client.js';
import { prisma } from './prisma.js';
import { randomUUID } from 'crypto';
export async function seedMahasiswa() {
  const m_mahasiswa = [
    {
      id: '1',
      nim: '201811001',
      nama: 'Nesmi Arianti Hasibuana',
      email: 'nesmi2018.tps@poltek-kampar.ac.id',
      kode_prodi: '11',
      jenis_kelamin: 'Perempuan',
      kelas_id: '9',
    },
    {
      id: '2',
      nim: '201811002',
      nama: 'Sugiarto',
      email: 'sugiarto2018.tps@poltek-kampar.ac.id',
      kode_prodi: '11',
      jenis_kelamin: 'Laki-Laki',
      kelas_id: '9',
    },
    {
      id: '3',
      nim: '201811003',
      nama: 'Sesti Yopita',
      email: 'sesti2018.tps@poltek-kampar.ac.id',
      kode_prodi: '11',
      jenis_kelamin: 'Perempuan',
      kelas_id: '9',
    },
    {
      id: '4',
      nim: '201811004',
      nama: 'Alnando Nikolas Sagala',
      email: 'alnando2018.tps@poltek-kampar.ac.id',
      kode_prodi: '11',
      jenis_kelamin: 'Laki-Laki',
      kelas_id: '9',
    },
    {
      id: '5',
      nim: '201811005',
      nama: 'Fitri Hidayani',
      email: 'fitrihidayani2018.tps@poltek-kampar.ac.id',
      kode_prodi: '11',
      jenis_kelamin: 'Perempuan',
      kelas_id: '9',
    },
    {
      id: '6',
      nim: '201811006',
      nama: 'Herliana Putri',
      email: 'herliana2018.tps@poltek-kampar.ac.id',
      kode_prodi: '11',
      jenis_kelamin: 'Perempuan',
      kelas_id: '9',
    },
    {
      id: '7',
      nim: '201811007',
      nama: 'Muhammad Ahsan Jihadan',
      email: 'muhammadahsan2018.tps@poltek-kampar.ac.id',
      kode_prodi: '11',
      jenis_kelamin: 'Laki-Laki',
      kelas_id: '9',
    },
    {
      id: '8',
      nim: '201811009',
      nama: 'Tedja Hadi Pratama',
      email: 'tedja2018.tps@poltek-kampar.ac.id',
      kode_prodi: '11',
      jenis_kelamin: 'Laki-Laki',
      kelas_id: '9',
    },
    {
      id: '9',
      nim: '201811010',
      nama: 'Rio ibnu ari febrianta',
      email: 'rio2018.tps@poltek-kampar.ac.id',
      kode_prodi: '11',
      jenis_kelamin: 'Laki-Laki',
      kelas_id: '9',
    },
    {
      id: '10',
      nim: '201811011',
      nama: 'Nur Hasmi',
      email: 'nur2018.tps@poltek-kampar.ac.id',
      kode_prodi: '11',
      jenis_kelamin: 'Perempuan',
      kelas_id: '9',
    },
  ];
  const date: Date = new Date(Date.now());
  const dataStore = m_mahasiswa.map((item) => {
    return {
      id: randomUUID(),
      nama: item.nama,
      nim: item.nim,
      email: item.email,
      kode_prodi: item.kode_prodi,
      jenis_kelamin:
        item.jenis_kelamin == 'Laki-Laki'
          ? JenisKelamin.LAKI_LAKI
          : JenisKelamin.PEREMPUAN,
      kode_kelas: item.kelas_id,
      createdAt: date.toISOString(),
      updatedAt: date.toISOString(),
    };
  });
  console.log(dataStore);

  await prisma.mahasiswa.createMany({
    data: dataStore,
    // skipDuplicates: true,
  });
}
// seedMahasiswa();
