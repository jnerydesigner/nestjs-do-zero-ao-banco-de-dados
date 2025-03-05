import { IUserDTO } from '../dto/user.dto';
import { Injectable } from '@nestjs/common';

@Injectable()
export class InMemoryUserRepository {
  private users: IUserDTO[] = [];

  createUser(user: IUserDTO): void {
    this.users.push(user);
  }

  findAllUsers() {
    return this.users;
  }

  findUser(id: string) {
    return this.users.find((user) => user.id === id);
  }

  delete(id: string) {
    this.users = this.users.filter((users) => users.id !== id);
  }
}
