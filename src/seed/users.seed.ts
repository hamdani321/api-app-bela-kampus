import 'dotenv/config';
import * as bcrypt from 'bcrypt';
import { prisma } from './prisma.js';
import { randomUUID } from 'crypto';
export async function seedUsers() {
  const users = [
    // { email: 'admin@poltek-kampar.ac.id', name: 'admin' },
    {
      id: '1',
      name: 'Nesmi Arianti Hasibuana',
      email: 'nesmi2018.tps@poltek-kampar.ac.id',
    },
    {
      id: '2',
      name: 'Sugiarto',
      email: 'sugiarto2018.tps@poltek-kampar.ac.id',
    },
    {
      id: '3',
      name: 'Sesti Yopita',
      email: 'sesti2018.tps@poltek-kampar.ac.id',
    },
    {
      id: '4',
      name: 'Alnando Nikolas Sagala',
      email: 'alnando2018.tps@poltek-kampar.ac.id',
    },
    {
      id: '5',
      name: 'Fitri Hidayani',
      email: 'fitrihidayani2018.tps@poltek-kampar.ac.id',
    },
    {
      id: '6',
      name: 'Herliana Putri',
      email: 'herliana2018.tps@poltek-kampar.ac.id',
    },
    {
      id: '7',
      name: 'Muhammad Ahsan Jihadan',
      email: 'muhammadahsan2018.tps@poltek-kampar.ac.id',
    },
    {
      id: '8',
      nim: '201811009',
      name: 'Tedja Hadi Pratama',
      email: 'tedja2018.tps@poltek-kampar.ac.id',
      kode_prodi: '11',
      jenis_kelamin: 'Laki-Laki',
      kelas_id: '9',
    },
    {
      id: '9',
      nim: '201811010',
      name: 'Rio ibnu ari febrianta',
      email: 'rio2018.tps@poltek-kampar.ac.id',
    },
    {
      id: '10',
      nim: '201811011',
      name: 'Nur Hasmi',
      email: 'nur2018.tps@poltek-kampar.ac.id',
    },
  ];

  const hashedUsers = await Promise.all(
    users.map(async (item, index) => {
      return {
        id: randomUUID(),
        name: item.name,
        email: item.email,
        password: await bcrypt.hash('123456', 10),
      };
    }),
  );
  console.log(hashedUsers);

  await prisma.users.createMany({
    data: hashedUsers,
    skipDuplicates: true,
  });
}
