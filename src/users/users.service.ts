import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaClientService } from '../common/prisma.client.service.js';
import { UpdateUserDto } from './dto/update-users.dto.js';

@Injectable()
export class UsersService {
  constructor(private prismaClientService: PrismaClientService) {}
  async users() {
    const data = await this.prismaClientService.users.findMany();
    return {
      message: 'Berhasil ambil data user!',
      data: data,
    };
  }

  async findOne(id: string) {
    const user = await this.prismaClientService.users.findUnique({
      where: {
        id: id,
      },
      include: {
        roles: true,
      },
    });
    if (!user) {
      throw new NotFoundException({
        message: 'User not found!',
      });
    }
    return {
      message: 'Berhasil ambil data user!',
      data: user,
    };
  }
  async update(id: string, body: UpdateUserDto) {
    return body;
  }
}
