import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserRepository } from './repository/user.repository';
import { NumberContactRepository } from './repository/number-contact.repository';
import { ContactBookRepository } from './repository/contact-book.repository';

@Global()
@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5436,
      username: 'root',
      password: 'root',
      database: 'typeorm_youtube',
      entities: [__dirname + '/../**/*.entity{.ts,.js}'],
      synchronize: true,
      logging: false,
    }),
  ],
  providers: [UserRepository, NumberContactRepository, ContactBookRepository],
  exports: [UserRepository, NumberContactRepository, ContactBookRepository],
})
export class DatabaseModule {}
