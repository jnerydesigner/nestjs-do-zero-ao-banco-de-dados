import {
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';

import { UpdateUserInput } from '@app/users/dto/update-user.input';
import { CreateUserInput } from '@app/users/dto/create-user.input';
import { UserEntity } from '../entities/user.entity';
import { NumberContactEntity } from '../entities/number-contact.entity';
import { ContactBookEntity } from '../entities/contact-book.entity';

@Injectable()
export class UserRepository {
  private userRepository: Repository<UserEntity>;
  private numberContactRepository: Repository<NumberContactEntity>;
  private contactBookRepository: Repository<ContactBookEntity>;
  private logger: Logger;
  constructor(private dataSource: DataSource) {
    this.userRepository = this.dataSource.getRepository(UserEntity);
    this.numberContactRepository =
      this.dataSource.getRepository(NumberContactEntity);
    this.contactBookRepository =
      this.dataSource.getRepository(ContactBookEntity);

    this.logger = new Logger(UserRepository.name);
  }

  async findAll() {
    return this.userRepository.find({
      relations: {
        numberContacts: true,
      },
    });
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
      relations: {
        numberContacts: true,
      },
    });

    if (!user) {
      throw new NotFoundException();
    }

    this.logger.log(user);

    const cont = await this.contactBookRepository.find({
      where: {
        principal: {
          id: user.id,
        },
      },
      relations: ['principal', 'contact'],
    });

    this.logger.log(cont);

    const contactsBook = await this.contactBookRepository.find({
      where: {
        principal: {
          id: user.id,
        },
      },
      relations: {
        principal: true,
        contact: {
          numberContacts: true,
        },
      },
    });

    this.logger.log(contactsBook);

    if (!contactsBook) {
      throw new NotFoundException();
    }

    const foundUser = contactsBook.find((book) => book.principal.id === id);

    if (!foundUser) {
      throw new Error(`User with id ${id} not found in contactsBook`);
    }

    const bookMap = {
      id: foundUser.principal.id,
      name: foundUser.principal.name,
      email: foundUser.principal.email,
      contacts: contactsBook.map((cb) => {
        return {
          id: cb.contact.id,
          name: cb.contact.name,
          email: cb.contact.email,
          numberContacts: cb.contact.numberContacts.map((nc) => nc),
        };
      }),
    };

    return bookMap;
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

  async createFaker(userDto: CreateUserInput) {
    const findUserByEmail = await this.userRepository.findOne({
      where: {
        email: userDto.email,
      },
    });

    if (!findUserByEmail) {
      const userCreate = this.userRepository.create({
        email: userDto.email,
        name: userDto.name,
      });
      const userSaveCreate = await this.userRepository.save(userCreate);

      if (userSaveCreate) {
        const numberContact = this.numberContactRepository.create({
          phone: userDto.phone,
          user: userSaveCreate,
        });
        await this.numberContactRepository.save(numberContact);
      }

      const usersCreated = await this.userRepository.find({
        relations: {
          numberContacts: true,
        },
      });

      return usersCreated;
    }
  }

  async findOneByEmail(email: string) {
    const userByEmail = await this.userRepository.findOne({
      where: {
        email,
      },
    });

    if (!userByEmail) {
      throw new NotFoundException('User Not Exists');
    }

    return userByEmail;
  }
}
