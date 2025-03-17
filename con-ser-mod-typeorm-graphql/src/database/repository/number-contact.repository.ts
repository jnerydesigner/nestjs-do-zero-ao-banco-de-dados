import { Injectable, NotFoundException } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';

import { UserEntity } from '../entities/user.entity';
import { NumberContactEntity } from '../entities/number-contact.entity';

@Injectable()
export class NumberContactRepository {
  private userRepository: Repository<UserEntity>;
  private numberContactRepository: Repository<NumberContactEntity>;
  constructor(private dataSource: DataSource) {
    this.userRepository = this.dataSource.getRepository(UserEntity);
    this.numberContactRepository =
      this.dataSource.getRepository(NumberContactEntity);
  }

  async createNumberContact(email: string, phone: string) {
    let existsUser = await this.userRepository.findOne({
      where: {
        email,
      },
    });

    if (!existsUser) {
      throw new NotFoundException('User not exists');
    }

    const createContact = this.numberContactRepository.create({
      phone,
      user: existsUser,
    });

    await this.numberContactRepository.save(createContact);

    existsUser = await this.userRepository.findOne({
      where: {
        email,
      },
      relations: {
        numberContacts: true,
      },
    });

    return existsUser;
  }
}
