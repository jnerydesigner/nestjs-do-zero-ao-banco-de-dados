import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class UsersResponseFake {
  @Field(() => [UserResponseFaker])
  users: UserResponseFaker[];
}

@ObjectType()
export class UserResponseFaker {
  @Field(() => Int)
  id: number;

  @Field(() => String)
  name: string;

  @Field(() => String)
  email: string;

  @Field(() => [NumberContactsResponse])
  numberContacts: NumberContactsResponse[];
}

@ObjectType()
export class NumberContactsResponse {
  @Field(() => Int)
  id: number;

  @Field(() => String)
  phone: string;
}
