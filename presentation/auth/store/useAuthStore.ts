import { firebaseCheckAuthStatus, firebaseForgotPassword, firebaseLogin, firebaseLogout, firebaseRegister } from "@/core/auth/actions/firebase-auth";
import { addFieldToUserProfileInFirestore, createUserProfileInFirestore, getUserProfileFromFirestore, refreshUserData } from "@/core/db/actions/firestore-data";
import { UserProfileData } from "@/core/interfaces/user/user-profile";
import { SecureStorageAdapter } from "@/helpers/adapters/secure-storage.adapter";
import { create } from "zustand";

export type AuthStatus = 'authenticated' | 'unauthenticated' | 'checking';

export interface AuthState {
    status: AuthStatus;
    token?: string;
    user?: UserProfileData;
    errorMessage?: string;

    login: (email: string, password: string) => Promise<boolean>;
    register: (name:string, cellphone: string, email: string, password: string) => Promise<boolean>;
    checkStatus: () => Promise<void>;
    logout: () => Promise<void>;
    forgotPassword: (email: string) => Promise<boolean>;
    registerSteps: (field: keyof UserProfileData, value: string)  => Promise<boolean>;

    changeStatus: (token?: string, user?: UserProfileData) => Promise<boolean>;

}

export const useAuthStore = create<AuthState>()((set, get) => ({
    //Properties
    status: 'checking',
    token: undefined,
    user: undefined,
    errorMessage: undefined,


    //Actions
    changeStatus: async (token?: string, user?: UserProfileData) => {
        
        if (!token || !user) {
            set({ status: 'unauthenticated', token: undefined, user: undefined, errorMessage: 'Inicia sesión para continuar' });
            await SecureStorageAdapter.removeItem('token');
            return false;
        }
        await refreshUserData(); //Actualiza los datos del usuario en firestore
        set({ status: 'authenticated', token: token, user: user, errorMessage: undefined });
        await SecureStorageAdapter.setItem('token', token);
        return true;
    },
    login: async (email: string, password: string) => {
        try {
            set({ status: 'checking' });
            const resp = await firebaseLogin(email, password);
            const completeUser = await getUserProfileFromFirestore(resp.user.id);
            return get().changeStatus(resp.token, completeUser);
        } catch (error: any) {
            set({ 
                status: 'unauthenticated', 
                token: undefined, 
                user: undefined,
                errorMessage: error.message
            });
            return false;
        }
    },

    register: async (name:string, cellphone: string, email: string, password: string) => {
        console.log('register', name, email, password);
        try {
            set({ status: 'checking' });
            const resp = await firebaseRegister(email, password, name);
            if (resp) {
                const full_user = await createUserProfileInFirestore(resp.user, {
                    phone: cellphone,
                });
                return get().changeStatus(resp.token, full_user);
            }
            return false;
        } catch (error: any) {
            console.log('error', error);
            set({ 
                status: 'unauthenticated', 
                token: undefined, 
                user: undefined,
                errorMessage: error.message 
            });
            return false;
        }
    },

    checkStatus: async () => {
        
        set({ status: 'checking' });
        
        firebaseCheckAuthStatus((user, token) => {
            if (user && token) {
                get().changeStatus(token, user);
            } else {
                set({ status: 'unauthenticated', token: undefined, user: undefined, errorMessage: 'Inicia sesión para continuar' });
            }
        });
    },

    logout: async () => {
        await SecureStorageAdapter.removeItem('token');
        set({ status: 'unauthenticated', token: undefined, user: undefined, errorMessage: undefined });

        try {
            await firebaseLogout();
            await SecureStorageAdapter.removeItem('token');
            set({ status: 'unauthenticated', token: undefined, user: undefined, errorMessage: undefined });
        } catch (error: any) {
            console.log(error);
        }
    },

    forgotPassword: async (email: string) => {
        try {
            const success = await firebaseForgotPassword(email);
            return success;
        } catch (error: any) {
            return false;
        }
    },

    registerSteps: async (field: keyof UserProfileData, value: string) => {
        try {
            const currentUser = get().user;
            if (!currentUser?.id) {
                return false;
            }
            // Actualizar el campo photoURL en firestore
            const addFieldOk = await addFieldToUserProfileInFirestore(currentUser.id, {
                [field]: value,
            });

            // Actualizar solo el campo photoURL en el estado
            set((state) => ({
                ...state,
                user: state.user ? {
                    ...state.user,
                    [field]: value
                } : undefined
            }));
            return true
        } catch (error: any) {
            console.log('error', error);
            return false;
        }
    }
}));