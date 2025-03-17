import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { NumberContactEntity } from './number-contact.entity';
import { ContactBookEntity } from './contact-book.entity';

@Entity('users')
@ObjectType()
export class UserEntity {
  @PrimaryGeneratedColumn()
  @Field(() => Int)
  id: number;

  @Column()
  @Field(() => String)
  name: string;

  @Column()
  @Field(() => String)
  email: string;

  @OneToMany(() => NumberContactEntity, (contact) => contact.user)
  @Field(() => [NumberContactEntity])
  numberContacts: NumberContactEntity[];

  @OneToMany(
    () => ContactBookEntity,
    (contactBookEntity) => contactBookEntity.principal,
  )
  contactPrincipal: ContactBookEntity;

  @OneToMany(
    () => ContactBookEntity,
    (contactBookEntity) => contactBookEntity.contact,
  )
  contactBookUser: ContactBookEntity;
}
