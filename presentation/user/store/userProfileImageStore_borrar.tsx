import { create } from 'zustand';

interface ProfileImageState {
    localImageUri: string | null;
    isUploading: boolean;
    
    setLocalImage: (uri: string) => void;
    setUploading: (uploading: boolean) => void;
    clearImages: () => void;
}

export const useProfileImageStore = create<ProfileImageState>((set) => ({
    localImageUri: null,
    isUploading: false,
    
    setLocalImage: (uri: string) => set({ localImageUri: uri }),
    setUploading: (uploading: boolean) => set({ isUploading: uploading }),
    clearImages: () => set({ localImageUri: null, isUploading: false }),
}));