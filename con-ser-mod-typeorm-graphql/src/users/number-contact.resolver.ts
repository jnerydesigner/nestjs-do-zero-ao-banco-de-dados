import { UserEntity } from '@app/database/entities/user.entity';
import { Args, Mutation, Resolver } from '@nestjs/graphql';
import { CreateContactNumberInput } from './dto/create-number-contact.input';
import { NumberContactService } from './number-contact.service';

@Resolver(() => UserEntity)
export class NumberContactResolver {
  constructor(private readonly numberContactService: NumberContactService) {}
  @Mutation(() => UserEntity)
  createNumberContact(
    @Args('createContactNumberInput')
    createContactNumberInput: CreateContactNumberInput,
  ) {
    return this.numberContactService.createNumberContact(
      createContactNumberInput.email,
      createContactNumberInput.phone,
    );
  }
}
