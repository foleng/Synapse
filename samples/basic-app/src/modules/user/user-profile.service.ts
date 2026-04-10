import { Injectable } from 'e:/me/Synapse/packages/common';

@Injectable()
export class UserProfileService {
  private profiles = {
    1: {
      id: 1,
      name: 'Admin User',
      email: 'admin@example.com',
      age: 30,
      role: 'admin',
      permissions: ['read', 'write', 'delete']
    },
    2: {
      id: 2,
      name: 'Regular User',
      email: 'user@example.com',
      age: 25,
      role: 'user',
      permissions: ['read']
    }
  };

  getProfile(userId: number) {
    return this.profiles[userId] || null;
  }

  updateProfile(userId: number, updates: Partial<any>) {
    if (this.profiles[userId]) {
      this.profiles[userId] = { ...this.profiles[userId], ...updates };
      return this.profiles[userId];
    }
    return null;
  }

  getAllProfiles() {
    return Object.values(this.profiles);
  }

  createProfile(profile: any) {
    const newId = Object.keys(this.profiles).length + 1;
    this.profiles[newId] = { id: newId, ...profile };
    return this.profiles[newId];
  }
}