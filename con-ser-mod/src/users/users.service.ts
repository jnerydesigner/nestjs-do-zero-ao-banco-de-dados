import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { IUserDTO, IUserRequestDTO } from '../dto/user.dto';
import { InMemoryUserRepository } from './inmemory.repository';

@Injectable()
export class UsersService {
  constructor(
    private readonly inMemoryUsesRepository: InMemoryUserRepository,
  ) {}
  createUser(request: IUserRequestDTO) {
    const id = randomUUID();
    const user: IUserDTO = {
      id,
      name: request.name,
      email: request.email,
    };

    this.inMemoryUsesRepository.createUser(user);

    return this.inMemoryUsesRepository.findUser(id);
  }

  findAll() {
    return this.inMemoryUsesRepository.findAllUsers();
  }

  findUser(id: string) {
    return this.inMemoryUsesRepository.findUser(id);
  }

  deleteUser(id: string) {
    return this.inMemoryUsesRepository.delete(id);
  }
}
