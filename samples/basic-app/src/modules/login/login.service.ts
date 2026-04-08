import { Injectable } from '@synapse/common';

@Injectable()
export class LoginService {
  private users = [
    { id: 1, username: 'admin', password: '123456', role: 'admin' },
    { id: 2, username: 'user', password: '123456', role: 'user' }
  ];

  async login(username: string, password: string) {
    const user = this.users.find(u => u.username === username && u.password === password);
    if (!user) {
      throw new Error('Invalid username or password');
    }
    return {
      token: `token-${user.id}`,
      user: {
        id: user.id,
        username: user.username,
        role: user.role
      }
    };
  }

  async validateToken(token: string) {
    const userId = parseInt(token.replace('token-', ''));
    const user = this.users.find(u => u.id === userId);
    return user;
  }
}