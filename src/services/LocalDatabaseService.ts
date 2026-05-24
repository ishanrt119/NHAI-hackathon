import { MMKV } from 'react-native-mmkv';

export const storage = new MMKV({
  id: 'secure-face-auth-db',
  encryptionKey: 'super_secure_offline_key_for_hackathon'
});

export interface UserProfile {
  id: string;
  name: string;
  embedding: number[];
  enrolledAt: number;
}

class LocalDatabaseService {
  private readonly USERS_KEY = 'enrolled_users';

  saveUser(profile: UserProfile): void {
    try {
      const users = this.getAllUsers();
      users.push(profile);
      storage.set(this.USERS_KEY, JSON.stringify(users));
      console.log(`User ${profile.name} saved successfully.`);
    } catch (e) {
      console.error('Failed to save user:', e);
      throw e;
    }
  }

  getAllUsers(): UserProfile[] {
    try {
      const usersJson = storage.getString(this.USERS_KEY);
      return usersJson ? JSON.parse(usersJson) : [];
    } catch (e) {
      console.error('Failed to get users:', e);
      return [];
    }
  }

  deleteUser(userId: string): void {
    try {
      let users = this.getAllUsers();
      users = users.filter(u => u.id !== userId);
      storage.set(this.USERS_KEY, JSON.stringify(users));
    } catch (e) {
      console.error('Failed to delete user:', e);
    }
  }

  clearAllData(): void {
    storage.clearAll();
  }
}

export default new LocalDatabaseService();
