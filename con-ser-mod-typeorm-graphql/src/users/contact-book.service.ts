import { ContactBookRepository } from '@app/database/repository/contact-book.repository';
import { Injectable } from '@nestjs/common';

@Injectable()
export class ContactBookService {
  constructor(private readonly contactBookRepository: ContactBookRepository) {}

  findAllPrincipal(email: string) {
    return this.contactBookRepository.getContactBook(email);
  }

  createContactBook(emailPrincipal: string, emailContactBook: string) {
    return this.contactBookRepository.createBookRepository(
      emailPrincipal,
      emailContactBook,
    );
  }

  findEmailBookContact(email: string) {
    return this.contactBookRepository.findEmailBookContact(email);
  }
}
