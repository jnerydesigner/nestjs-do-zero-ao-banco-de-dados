import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersResolver } from './users.resolver';
import { FakerUserResolver } from './faker-user.resolver';
import { NumberContactResolver } from './number-contact.resolver';
import { NumberContactService } from './number-contact.service';
import { ContactBookService } from './contact-book.service';
import { ContactBookResolver } from './contact-book.resolver';

@Module({
  providers: [
    UsersResolver,
    UsersService,
    FakerUserResolver,
    NumberContactResolver,
    NumberContactService,
    ContactBookService,
    ContactBookResolver,
  ],
})
export class UsersModule {}
