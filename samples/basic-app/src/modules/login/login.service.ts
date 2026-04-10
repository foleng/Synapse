import { Injectable } from 'e:/me/Synapse/packages/common';
import { UserProfileService } from '../user/user-profile.service';

@Injectable()
export class LoginService {
  constructor(private userProfileService: UserProfileService) {}

  private users = [
    { id: 1, username: 'admin', password: '123456', role: 'admin' },
    { id: 2, username: 'user', password: '123456', role: 'user' }
  ];

  async login(username: string, password: string) {
    const user = this.users.find(u => u.username === username && u.password === password);
    if (!user) {
      throw new Error('Invalid username or password');
    }
    
    // 获取用户资料
    const profile = this.userProfileService.getProfile(user.id);
    
    return {
      token: `token-${user.id}`,
      user: {
        ...user,
        ...profile
      }
    };
  }

  async validateToken(token: string) {
    const userId = parseInt(token.replace('token-', ''));
    const user = this.users.find(u => u.id === userId);
    return user;
  }
}