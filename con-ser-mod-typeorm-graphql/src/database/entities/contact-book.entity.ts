import { Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { UserEntity } from './user.entity';
import { Field, Int, ObjectType } from '@nestjs/graphql';

@Entity('contact_book')
@ObjectType()
export class ContactBookEntity {
  @PrimaryGeneratedColumn()
  @Field(() => Int)
  id: number;

  @ManyToOne(() => UserEntity, (user) => user.contactPrincipal)
  @JoinColumn({ name: 'principal_id' })
  @Field(() => UserEntity)
  principal: UserEntity;

  @ManyToOne(() => UserEntity, (user) => user.contactBookUser)
  @JoinColumn({ name: 'contact_id' })
  @Field(() => UserEntity)
  contact: UserEntity;
}
