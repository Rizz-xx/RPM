import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import * as bcrypt from 'bcrypt';

import { PrismaService } from '../prisma/prisma.service';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { buildQueryOptions } from '../common/helpers/pagination.helper';

import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findAll(query: PaginationQueryDto) {
    const {
      skip,
      take,
      page,
      limit,
      orderBy,
    } = buildQueryOptions(query, [
      'id',
      'username',
      'name',
      'role',
      'created_at',
    ]);

    const where = query.search
      ? {
          OR: [
            {
              username: {
                contains: query.search,
              },
            },
            {
              name: {
                contains: query.search,
              },
            },
          ],
        }
      : {};

    const [users, total] = await Promise.all([
      this.prisma.users.findMany({
        where,
        orderBy,
        skip,
        take,
        select: {
          id: true,
          username: true,
          name: true,
          role: true,
          created_at: true,
        },
      }),

      this.prisma.users.count({
        where,
      }),
    ]);

    return {
      data: users,
      meta: {
        page,
        limit,
        total,
        total_pages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: number) {
    const user = await this.prisma.users.findUnique({
      where: { id },
      select: {
        id: true,
        username: true,
        name: true,
        role: true,
        created_at: true,
      },
    });

    if (!user) {
      throw new NotFoundException(`User dengan ID ${id} tidak ditemukan`);
    }

    return user;
  }

  async create(createUserDto: CreateUserDto) {
    const existingUser = await this.prisma.users.findUnique({
      where: {
        username: createUserDto.username,
      },
    });

    if (existingUser) {
      throw new ConflictException('Username sudah digunakan');
    }

    const { password, ...userData } = createUserDto;

    const password_hash = await bcrypt.hash(password, 10);

    const user = await this.prisma.users.create({
      data: {
        ...userData,
        password_hash,
      },
    });

    const { password_hash: _, ...result } = user;

    return result;
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const user = await this.prisma.users.findUnique({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException(`User dengan ID ${id} tidak ditemukan`);
    }

    if (
      updateUserDto.username &&
      updateUserDto.username !== user.username
    ) {
      const existingUser = await this.prisma.users.findUnique({
        where: {
          username: updateUserDto.username,
        },
      });

      if (existingUser) {
        throw new ConflictException('Username sudah digunakan');
      }
    }

    const data: any = { ...updateUserDto };

    if (updateUserDto.password) {
      data.password_hash = await bcrypt.hash(
        updateUserDto.password,
        10,
      );
      delete data.password;
    }

    const updatedUser = await this.prisma.users.update({
      where: { id },
      data,
    });

    const { password_hash: _, ...result } = updatedUser;

    return result;
  }

  async remove(id: number) {
    const user = await this.prisma.users.findUnique({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException(`User dengan ID ${id} tidak ditemukan`);
    }

    return this.prisma.users.delete({
      where: { id },
      select: {
        id: true,
        username: true,
        name: true,
        role: true,
        created_at: true,
      },
    });
  }

  async findByUsername(username: string) {
    return this.prisma.users.findUnique({
      where: {
        username,
      },
    });
  }
}