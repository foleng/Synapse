import { Injectable } from '@synapse/common';

@Injectable()
export class UserService {
  getUsers() {
    return ['Alice', 'Bob', 'Charlie'];
  }

  getUserById(id: number) {
    return { id, name: `User ${id}` };
  }
}
