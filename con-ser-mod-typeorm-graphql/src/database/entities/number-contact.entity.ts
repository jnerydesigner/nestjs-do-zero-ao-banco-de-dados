import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { UserEntity } from './user.entity';
import { Field, Int, ObjectType } from '@nestjs/graphql';

@Entity('number_contact')
@ObjectType()
export class NumberContactEntity {
  @PrimaryGeneratedColumn()
  @Field(() => Int)
  id: number;

  @Column()
  @Field(() => String)
  phone: string;

  @ManyToOne(() => UserEntity, (user) => user.numberContacts)
  @Field(() => UserEntity)
  user: UserEntity;
}
