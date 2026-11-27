import { randomUUID } from 'crypto';
import { prisma } from './prisma.js';

export async function seedSekolah() {
  const date: Date = new Date(Date.now());

  const dataSekolah = [
    {
      nama: 'SMAN 1 Bangkinang',
      telepon: '(0761) 32145',
      email: 'sman1bkn_official@sch.id',
      latitude: 0.334125,
      longitude: 100.021458,
      createdAt: date.toISOString(),
      updatedAt: date.toISOString(),
      alamat:
        'Jl. Jend. Sudirman No.65, Langgini, Kec. Bangkinang, Kabupaten Kampar, Riau',
    },
    {
      nama: 'SMAN 2 Bangkinang',
      telepon: '(0761) 32478',
      email: 'sman2bangkinang@riau.sch.id',
      latitude: 0.341254,
      longitude: 100.034125,
      createdAt: date.toISOString(),
      updatedAt: date.toISOString(),
      alamat:
        'Jl. Dr. H. Rahman Saleh No.55, Air Tiris / Sawah, Kec. Bangkinang, Kabupaten Kampar, Riau',
    },
    {
      nama: 'SMAN 3 Bangkinang',
      telepon: '-',
      email: 'sman3bangkinangkec@gmail.com',
      latitude: 0.358412,
      longitude: 100.089412,
      createdAt: date.toISOString(),
      updatedAt: date.toISOString(),
      alamat: 'Jl. Poros Salo, Kec. Salo, Kabupaten Kampar, Riau',
    },
    {
      nama: 'SMAN 1 Kampar',
      telepon: '(0761) 598123',
      email: 'sman1_kampar@yahoo.co.id',
      latitude: 0.362145,
      longitude: 101.182341,
      createdAt: date.toISOString(),
      updatedAt: date.toISOString(),
      alamat:
        'Jl. Raya Pekanbaru - Bangkinang, Air Tiris, Kec. Kampar, Kabupaten Kampar, Riau',
    },
    {
      nama: 'SMAN 2 Kampar',
      telepon: '-',
      email: 'sman2kampar_riau@gmail.com',
      latitude: 0.384512,
      longitude: 101.245678,
      createdAt: date.toISOString(),
      updatedAt: date.toISOString(),
      alamat: 'Jl. Raya Tg. Rambutan, Kec. Kampar, Kabupaten Kampar, Riau',
    },
    {
      nama: 'SMKN 1 Bangkinang',
      telepon: '(0761) 32189',
      email: 'smkn1bkn_jaya@smk.belajar.id',
      latitude: 0.338412,
      longitude: 100.024512,
      createdAt: date.toISOString(),
      updatedAt: date.toISOString(),
      alamat:
        'Jl. Tuanku Tambusai, Langgini, Kec. Bangkinang, Kabupaten Kampar, Riau',
    },
    {
      nama: 'SMKN 2 Bangkinang',
      telepon: '(0761) 31456',
      email: 'smkn2bkn_official@gmail.com',
      latitude: 0.342154,
      longitude: 100.041254,
      createdAt: date.toISOString(),
      updatedAt: date.toISOString(),
      alamat: 'Jl. Lingkar, Kumantan, Kec. Bangkinang, Kabupaten Kampar, Riau',
    },
    {
      nama: 'MAN 1 Kampar',
      telepon: '(0761) 789456',
      email: 'man1kampar_kemenag@kemenag.go.id',
      latitude: 0.384512,
      longitude: 101.245678,
      createdAt: date.toISOString(),
      updatedAt: date.toISOString(),
      alamat: 'Tanjung Rambutan, Kec. Kampar, Kabupaten Kampar, Riau',
    },
    {
      nama: 'MAN 2 Kampar',
      telepon: '(0761) 789457',
      email: 'man2kampar_official@kemenag.go.id',
      latitude: 0.362145,
      longitude: 101.182341,
      createdAt: date.toISOString(),
      updatedAt: date.toISOString(),
      alamat: 'Air Tiris, Kec. Kampar, Kabupaten Kampar, Riau',
    },
    {
      nama: 'SLB Negeri Kabupaten Kampar',
      telepon: '-',
      email: 'slbnegerikampar_riau@gmail.com',
      latitude: 0.325412,
      longitude: 100.031458,
      createdAt: date.toISOString(),
      updatedAt: date.toISOString(),
      alamat:
        'Jl. KH. Hasyim Asari, Laboy Jaya, Kec. Bangkinang, Kabupaten Kampar, Riau',
    },
  ];
  await prisma.sekolah.createMany({
    data: dataSekolah.map((item, index) => {
      return {
        id: randomUUID(),
        npsn: String(index),
        nama: item.nama,
        telepon: item.telepon,
        email: item.email,
        latitude: String(item.latitude),
        longitude: String(item.longitude),
        alamat: item.alamat,
        createdAt: item.createdAt,
        updatedAt: item.updatedAt,
      };
    }),
  });
}
