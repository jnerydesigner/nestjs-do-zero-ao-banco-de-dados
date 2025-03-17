import { Field, Int, ObjectType } from '@nestjs/graphql';
import { NumberContactsResponse } from './number-contact.response';

@ObjectType()
export class ContactBookResponse {
  @Field(() => Int)
  id: number;

  @Field(() => String)
  name: string;

  @Field(() => String)
  email: string;

  @Field(() => [ContactsResponse])
  contacts: ContactsResponse[];
}

@ObjectType()
export class ContactsResponse {
  @Field(() => Int)
  id: number;

  @Field(() => String)
  name: string;

  @Field(() => String)
  email: string;

  @Field(() => [NumberContactsResponse], { nullable: true })
  numberContacts: NumberContactsResponse[];
}
