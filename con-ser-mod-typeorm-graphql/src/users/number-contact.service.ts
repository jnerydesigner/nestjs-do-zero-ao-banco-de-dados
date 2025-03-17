import { NumberContactRepository } from '@app/database/repository/number-contact.repository';
import { Injectable } from '@nestjs/common';

@Injectable()
export class NumberContactService {
  constructor(
    private readonly numberContactRepository: NumberContactRepository,
  ) {}
  async createNumberContact(email: string, phone: string) {
    return this.numberContactRepository.createNumberContact(email, phone);
  }
}
