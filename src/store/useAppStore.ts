import { create } from 'zustand';
import LocalDatabaseService, { UserProfile } from '../services/LocalDatabaseService';

interface AppState {
  users: UserProfile[];
  refreshUsers: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  users: LocalDatabaseService.getAllUsers(),
  refreshUsers: () => set({ users: LocalDatabaseService.getAllUsers() })
}));
