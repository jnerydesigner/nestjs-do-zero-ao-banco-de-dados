/* eslint-disable @typescript-eslint/no-unsafe-return */
import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { CreateUserInput } from './dto/create-user.input';
import { UpdateUserInput } from './dto/update-user.input';
import { UserRepository } from '@app/database/repository/user.repository';
import { faker } from '@faker-js/faker';
import { UsersResponseFake } from './dto/number-contact.response';

@Injectable()
export class UsersService {
  private logger: Logger;
  constructor(private readonly userRepository: UserRepository) {
    this.logger = new Logger(UsersService.name);
  }
  create(createUserInput: CreateUserInput) {
    return this.userRepository.create(createUserInput);
  }

  findAll() {
    return this.userRepository.findAll();
  }

  findOne(id: number) {
    return this.userRepository.findById(id);
  }

  findOneByEmail(email: string) {
    try {
      console.log(email);
      return this.userRepository.findOneByEmail(email);
    } catch (e) {
      return e;
    }
  }

  update(id: number, updateUserInput: UpdateUserInput) {
    return this.userRepository.update(id, updateUserInput);
  }

  remove(id: number) {
    return this.userRepository.delete(id);
  }

  async createFaker(qtd: number) {
    const users = faker.helpers.multiple(this.createRandomUser, {
      count: qtd,
    });

    const usersCreate = users.map((user) => {
      return this.userRepository.createFaker({
        name: user.name,
        email: user.email,
        phone: user.phone,
      });
    });

    if (!usersCreate) {
      throw new NotFoundException('User not created');
    }

    const usersSave = (await Promise.all(usersCreate))[0];

    if (!usersSave) {
      throw new NotFoundException();
    }

    const arrayResponse: UsersResponseFake = {
      users: usersSave.flatMap((user) => {
        return {
          id: user.id,
          name: user.name,
          email: user.email,
          numberContacts: user.numberContacts.map((uc) => {
            return {
              id: uc.id,
              phone: uc.phone,
            };
          }),
        };
      }),
    };

    this.logger.log(arrayResponse);

    return arrayResponse;
  }

  createRandomUser(this: void) {
    return {
      name: faker.internet.username(),
      email: faker.internet.email(),
      phone: faker.phone.number(),
    };
  }
}
