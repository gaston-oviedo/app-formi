
import { deleteUserProfileFromFirestore } from "@/core/db/actions/firestore-data";
import { deleteUserImagesFromStorage } from "@/core/storage/actions/firebase-storage";
import { firebaseDeleteUser } from "./firebase-auth";

export const deleteUserAccount = async (userId: string) => {
    // 1. Eliminar archivos de Storage
    await deleteUserImagesFromStorage(userId);
  
    // 2. Eliminar documento de Firestore
    await deleteUserProfileFromFirestore(userId);
  
    // 3. Eliminar usuario de Auth (debe ser el último paso)
    await firebaseDeleteUser();
  };