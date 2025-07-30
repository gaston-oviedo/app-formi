import { UserFirebaseAuth } from '@/core/auth/interface/user';
import { auth, db } from '@/core/config/firebase';
import { UserProfileData } from '@/core/interfaces/user/user-profile';
import { deleteDoc, doc, getDoc, serverTimestamp, setDoc, Timestamp, updateDoc } from 'firebase/firestore';

// Datos adicionales del formulario de registro
interface AdditionalDataRegisterScreen {
  phone: string;
};

// Función para crear el perfil completo en Firestore
export const createUserProfileInFirestore = async (
  user: UserFirebaseAuth, 
  additionalData: AdditionalDataRegisterScreen
) => {
  try {
    const userRef = doc(db, 'users', user.id);
    
    // Combinar datos del usuario autenticado con datos adicionales
    const userProfile: UserProfileData = {
      // Datos de Firebase Auth
      id: user.id,
      email: user.email,
      emailVerified: user.emailVerified,
      fullName: user.fullName,
      isActive: user.isActive,
      
      // Datos adicionales del formulario de registro
      phone: additionalData.phone,
      
      // Metadatos
      createdAt: Timestamp.fromDate(new Date()),
      updatedAt: Timestamp.fromDate(new Date()),
    };

    // Crear el documento en Firestore
    await setDoc(userRef, userProfile);
    
    console.log('Perfil de usuario creado exitosamente en Firestore');
    return userProfile;
    
  } catch (error) {
    console.error('Error al crear perfil en Firestore:', error);
    throw new Error('Error al crear el perfil del usuario');
  }
};

// Función para actualizar el perfil existente
export const addFieldToUserProfileInFirestore = async (
  userId: string, 
  updates: Partial<UserProfileData>
) => {
  try {
    const userRef = doc(db, 'users', userId);
    
    await setDoc(userRef, {
      ...updates,
      updatedAt: serverTimestamp(),
    }, { merge: true }); // merge: true para no sobrescribir campos existentes
    
    console.log('Perfil de usuario actualizado exitosamente');
    return true;
    
  } catch (error) {
    console.error('Error al actualizar perfil en Firestore:', error);
    throw new Error('Error al actualizar el perfil del usuario');
  }
};

// Función para obtener el perfil completo del usuario
export const getUserProfileFromFirestore = async (userId: string) => {
  try {
    const userRef = doc(db, 'users', userId);
    const userDoc = await getDoc(userRef);
    
    if (userDoc.exists()) {
      return userDoc.data() as UserProfileData;
    } else {
      console.log('No se encontró perfil para el usuario:', userId);
      return undefined;
    }
    
  } catch (error) {
    console.error('Error al obtener perfil de Firestore:', error);
    throw new Error('Error al obtener el perfil del usuario');
  }
};

// Función para actualizar el perfil existente con la data de UserFirebaseAuth
export const refreshUserData = async () => {
    try {
        const currentUser = auth.currentUser;
        if (currentUser) {
            // Recargar datos del usuario
            await currentUser.reload();
            
            const userRef = doc(db, 'users', currentUser.uid);

            const updateData = {
                id: currentUser.uid,
                email: currentUser.email,
                fullName: currentUser.displayName,
                isActive: true,
                emailVerified: currentUser.emailVerified,
                }

            await updateDoc(userRef, updateData);
            return true;
        }   
        return false;
    } catch (error) {
        console.error('Error al refrescar datos del usuario:', error);
        throw error;
    }
};

export const deleteUserProfileFromFirestore = async (userId: string) => {
  try {
    const userRef = doc(db, 'users', userId);
    await deleteDoc(userRef);
  } catch (error) {
    console.error('Error al eliminar perfil de Firestore:', error);
  }
};