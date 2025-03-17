import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class CreateContactNumberInput {
  @Field(() => String)
  email: string;

  @Field(() => String)
  phone: string;
}
