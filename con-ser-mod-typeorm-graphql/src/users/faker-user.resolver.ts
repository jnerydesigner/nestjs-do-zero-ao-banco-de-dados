import { UserEntity } from '@app/database/entities/user.entity';
import { Args, Int, Mutation, Resolver } from '@nestjs/graphql';

import { UsersService } from './users.service';
import { UsersResponseFake } from './dto/number-contact.response';

@Resolver(() => UserEntity)
export class FakerUserResolver {
  constructor(private readonly userService: UsersService) {}

  @Mutation(() => [UsersResponseFake])
  createUserFaker(@Args('qtd', { type: () => Int }) qtd: number) {
    return this.userService.createFaker(qtd);
  }
}
