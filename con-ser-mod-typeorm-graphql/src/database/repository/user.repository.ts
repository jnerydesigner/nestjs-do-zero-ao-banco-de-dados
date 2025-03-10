import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { UpdateUserInput } from '@app/users/dto/update-user.input';
import { CreateUserInput } from '@app/users/dto/create-user.input';

@Injectable()
export class UserRepository {
  private userRepository: Repository<User>;
  constructor(private dataSource: DataSource) {
    this.userRepository = this.dataSource.getRepository(User);
  }

  async findAll() {
    return this.userRepository.find();
  }

  async create(userDto: CreateUserInput) {
    const findUserByEmail = await this.findUserByEmail(userDto.email);

    if (!findUserByEmail) {
      const userCreate = this.userRepository.create(userDto);
      await this.userRepository.save(userCreate);
      return await this.userRepository.findOne({
        where: {
          email: userDto.email,
        },
      });
    }
  }

  async update(id: number, updateUserDto: UpdateUserInput) {
    await this.findById(id);

    await this.userRepository.update(id, updateUserDto);

    return await this.findById(id);
  }

  async findUserByEmail(email: string) {
    const user = await this.userRepository.findOne({
      where: {
        email,
      },
    });

    if (user) {
      throw new ConflictException('User Exists');
    }

    return false;
  }

  async findById(id: number) {
    const user = await this.userRepository.findOne({
      where: {
        id,
      },
    });

    if (!user) {
      throw new NotFoundException();
    }

    return user;
  }

  async delete(id: number) {
    const user = await this.userRepository.findOne({
      where: {
        id,
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    await this.userRepository.delete(id);

    return user;
  }
}
