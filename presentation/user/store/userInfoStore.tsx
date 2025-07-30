import { getUserProfileFromFirestore } from '@/core/db/actions/firestore-data';
import { UserProfileData } from '@/core/interfaces/user/user-profile';
import { create } from 'zustand';

interface UserState {
  userData?: UserProfileData;
  setUserData: (data: UserProfileData) => void;
  fetchUserData: (userId: string) => Promise<void>;
  clearUserData: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  userData: undefined,
  setUserData: (data) => set({ userData: data }),
  fetchUserData: async (userId) => {
    const data = await getUserProfileFromFirestore(userId);
    set({ userData: data });
  },
  clearUserData: () => set({ userData: undefined }),
}));