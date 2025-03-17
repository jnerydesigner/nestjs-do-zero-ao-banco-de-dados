import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { InMemoryUserRepository } from './inmemory.repository';

@Module({
  controllers: [UsersController],
  providers: [UsersService, InMemoryUserRepository],
})
export class UsersModule {}
