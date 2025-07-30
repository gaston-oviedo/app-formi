import { UserFirebaseAuth } from '@/core/auth/interface/user';
import { auth } from '@/core/config/firebase';
import { getUserProfileFromFirestore } from '@/core/db/actions/firestore-data';
import { UserProfileData } from '@/core/interfaces/user/user-profile';
import {
    User as FirebaseUser,
    createUserWithEmailAndPassword,
    onAuthStateChanged,
    sendEmailVerification,
    sendPasswordResetEmail,
    signInWithEmailAndPassword,
    signOut,
    updateProfile
} from 'firebase/auth';


const mapFirebaseUserToUserFirebaseAuth = (firebaseUser: FirebaseUser, fullName: string|null): UserFirebaseAuth => {
    return {
        id: firebaseUser.uid,
        email: firebaseUser.email || '',
        fullName: fullName || '',
        isActive: true,
        emailVerified: firebaseUser.emailVerified,
    };
};

// Login
export const firebaseLogin = async (email: string, password: string) => {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const firebaseUser = userCredential.user;
        const token = await firebaseUser.getIdToken();
        return {
            user: mapFirebaseUserToUserFirebaseAuth(firebaseUser, null),
            token
        };
    } catch (error: any) {
        console.log('ErrorLogin', error);
        throw new Error(getFirebaseErrorMessage(error.code));
    }
};

// Registro
export const firebaseRegister = async (email: string, password: string, fullName: string) => {
    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const firebaseUser = userCredential.user;
        const token = await firebaseUser.getIdToken();

        await updateProfile(firebaseUser, {
            displayName: fullName,
          });

        // Enviar email de verificación automáticamente
        await firebaseSendEmailVerification();

        const userData = mapFirebaseUserToUserFirebaseAuth(firebaseUser, fullName);

        return {
            user: userData,
            token
        };
    } catch (error: any) {
        console.log('errorRegister', error);
        throw new Error(getFirebaseErrorMessage(error.code));
    }
};

// Logout
export const firebaseLogout = async () => {
    await signOut(auth);
};

// Verificar estado
export const firebaseCheckAuthStatus = (callback: (user?: UserProfileData, token?: string) => void) => {
    return onAuthStateChanged(auth, async (firebaseUser) => {
        if (firebaseUser) {
            try {
                const token = await firebaseUser.getIdToken();
                //Traer datos de firestore
                const completeUser = await getUserProfileFromFirestore(firebaseUser.uid);
                callback(completeUser, token);
            } catch (error) {
                console.error('Error al obtener el token:', error);
                callback(undefined, undefined);
            }
        } else {
            callback(undefined, undefined);
        }
    });
};

// Envio mail de verificacion
export const firebaseSendEmailVerification = async () => {
    try {
        if (auth.currentUser && !auth.currentUser.emailVerified) {
            await sendEmailVerification(auth.currentUser);
            return true;
        }
        return false;
    } catch (error: any) {
        console.error('Error al enviar email de verificación:', error);
        throw new Error(getFirebaseErrorMessage(error.code));
    }
};

// Olvidé mi contraseña
export const firebaseForgotPassword = async (email: string) => {
    try {
        await sendPasswordResetEmail(auth, email);
        return true;
    } catch (error: any) {
        throw new Error(getFirebaseErrorMessage(error.code));
    }
};

export const firebaseDeleteUser = async () => {
    if (auth.currentUser) {
        await auth.currentUser.delete();
    }
    else {
        throw new Error('No hay usuario logueado');
    }
};


// Traducir errores
const getFirebaseErrorMessage = (errorCode: string): string => {
    switch (errorCode) {
        case 'auth/user-not-found': return 'No existe una cuenta con este email';
        case 'auth/wrong-password': return 'Contraseña incorrecta';
        case 'auth/invalid-email': return 'Email inválido';
        case 'auth/invalid-credential': return 'Email o contraseña incorrectos, si aun no tienes una cuenta, crea una';
        case 'auth/weak-password': return 'La contraseña debe tener al menos 6 caracteres';
        case 'auth/email-already-in-use': return 'Ya existe una cuenta con este email, por favor inicia sesión';
        default: return 'Error de autenticación';
    }
};