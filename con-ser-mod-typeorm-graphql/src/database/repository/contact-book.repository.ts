import {
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';

import { UserEntity } from '../entities/user.entity';
import { NumberContactEntity } from '../entities/number-contact.entity';
import { ContactBookEntity } from '../entities/contact-book.entity';

@Injectable()
export class ContactBookRepository {
  private userRepository: Repository<UserEntity>;
  private numberContactRepository: Repository<NumberContactEntity>;
  private contactBookRepository: Repository<ContactBookEntity>;
  private logger: Logger;
  constructor(private dataSource: DataSource) {
    this.logger = new Logger(ContactBookRepository.name);
    this.userRepository = this.dataSource.getRepository(UserEntity);
    this.numberContactRepository =
      this.dataSource.getRepository(NumberContactEntity);

    this.contactBookRepository =
      this.dataSource.getRepository(ContactBookEntity);
  }

  async getContactBook(email: string) {
    const principal = await this.contactBookRepository.findOne({
      where: {
        principal: {
          email,
        },
      },
    });

    if (!principal) {
      throw new NotFoundException('Principal Not exists');
    }
  }

  async createBookRepository(emailPrincipal: string, emailContactBook: string) {
    const userPrincipal = await this.userRepository.findOne({
      where: {
        email: emailPrincipal,
      },
    });

    if (!userPrincipal) {
      throw new NotFoundException('Principal Not exists');
    }

    const userContactBook = await this.userRepository.findOne({
      where: {
        email: emailContactBook,
      },
    });

    if (!userContactBook) {
      throw new NotFoundException('Principal Not exists');
    }

    const bookContactUsers = await this.contactBookRepository.findOne({
      where: {
        principal: {
          id: userPrincipal.id,
        },
        contact: {
          id: userContactBook.id,
        },
      },
    });

    if (bookContactUsers) {
      throw new ConflictException('Exists Contact Book');
    }

    const contactBookCreate = this.contactBookRepository.create({
      principal: userPrincipal,
      contact: userContactBook,
    });

    const contactBookSave =
      await this.contactBookRepository.save(contactBookCreate);

    const contactsBook = await this.contactBookRepository.find({
      where: {
        principal: {
          id: contactBookSave.principal.id,
        },
      },
      relations: ['contact'],
    });

    const bookMap = {
      id: contactBookSave.principal.id,
      name: contactBookSave.principal.name,
      email: contactBookSave.principal.email,
      contacts: contactsBook.map((cb) => cb.contact),
    };

    return bookMap;
  }

  async findEmailBookContact(email: string) {
    const userPrincipal = await this.userRepository.findOne({
      where: {
        email,
      },
    });

    if (!userPrincipal) {
      throw new NotFoundException('Principal Not exists');
    }

    const contactsBook = await this.contactBookRepository.find({
      where: {
        principal: {
          id: userPrincipal.id,
        },
      },
      relations: {
        principal: true,
        contact: {
          numberContacts: true,
        },
      },
      order: {
        contact: {
          name: 'ASC',
        },
      },
    });

    if (!contactsBook) {
      throw new NotFoundException();
    }

    const foundUser = contactsBook.find(
      (book) => book.principal.id === userPrincipal.id,
    );

    if (!foundUser) {
      throw new Error(
        `User with id ${userPrincipal.id} not found in contactsBook`,
      );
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
}
