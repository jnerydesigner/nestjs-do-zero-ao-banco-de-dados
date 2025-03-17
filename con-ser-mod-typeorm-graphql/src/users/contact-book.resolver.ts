import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { ContactBookService } from './contact-book.service';
import { UserEntity } from '@app/database/entities/user.entity';
import { ContactBookInput } from './dto/contact-book.input';
import { ContactBookResponse } from './dto/contact-book.response';

@Resolver(() => UserEntity)
export class ContactBookResolver {
  constructor(private readonly contactBookService: ContactBookService) {}

  @Query(() => [UserEntity], { name: 'contactBook' })
  findContacts(@Args('email', { type: () => String }) email: string) {
    return this.contactBookService.findAllPrincipal(email);
  }

  @Mutation(() => ContactBookResponse, { name: 'createContactBook' })
  createContactBook(
    @Args('contactBookInput') contactBookInput: ContactBookInput,
  ) {
    return this.contactBookService.createContactBook(
      contactBookInput.emailPrincipal,
      contactBookInput.emailContactBook,
    );
  }

  @Query(() => ContactBookResponse, { name: 'findContactBook' })
  findByEmailContactBook(@Args('email') email: string) {
    return this.contactBookService.findEmailBookContact(email);
  }
}
