import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class ContactBookInput {
  @Field(() => String)
  emailPrincipal: string;

  @Field(() => String)
  emailContactBook: string;
}
