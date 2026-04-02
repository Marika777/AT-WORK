import { create } from 'zustand';
import type { UserStore } from '../types/';

export const useUserStore = create<UserStore>((set) => ({
  users: [],
  archivedUsers: [],
  
  setUsers: (users) => set({ users }),
  
  archiveUser: (id) => set((state) => {
    const userToArchive = state.users.find(u => u.id === id);
    if (!userToArchive) return state;
    return {
      users: state.users.filter(u => u.id !== id),
      archivedUsers: [...state.archivedUsers, userToArchive]
    };
  }),

  unarchiveUser: (id) => set((state) => {
    const userToActive = state.archivedUsers.find(u => u.id === id);
    if (!userToActive) return state;
    return {
      archivedUsers: state.archivedUsers.filter(u => u.id !== id),
      users: [...state.users, userToActive]
    };
  }),

  hideUser: (id) => set((state) => ({
    users: state.users.filter(u => u.id !== id)
  })),

  updateUser: (updatedUser) => set((state) => ({
    users: state.users.map(u => u.id === updatedUser.id ? updatedUser : u)
  }))
}));