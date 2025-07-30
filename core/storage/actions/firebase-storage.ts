import { storage } from '@/core/config/firebase';
import { deleteObject, getDownloadURL, ref, uploadBytes } from 'firebase/storage';

export const uploadRegisterImages = async (userId: string | undefined, imageUri: string, type: 'profile' | 'document'): Promise<string> => {
    try {
        // Convertir URI a blob
        const response = await fetch(imageUri);
        const blob = await response.blob();

        // Elegir el path según el tipo
        let filePath = '';
        switch (type) {
            case 'document':
                filePath = `users/documents/${userId}/document.jpg`;
                break;
            case 'profile':
            default:
                filePath = `users/profile-pictures/${userId}/profile-image.jpg`;
        }
        
        // Crear referencia en Firebase Storage
        const storageRef = ref(storage, filePath);
        
        // Subir la imagen
        await uploadBytes(storageRef, blob);
        
        // Obtener la URL de descarga
        const downloadURL = await getDownloadURL(storageRef);
        
        console.log('Imagen subida exitosamente:', downloadURL);
        return downloadURL;
        
    } catch (error) {
        console.error('Error al subir imagen:', error);
        throw new Error('Error al subir la imagen de perfil');
    }
};

export const deleteUserImagesFromStorage = async (userId: string) => {
    try {
        const storageRef = ref(storage, `users/profile-pictures/${userId}/profile-image.jpg`);
        await deleteObject(storageRef);
    } catch (error) {
        console.error('Error al eliminar imagen de perfil:', error);
    }
    try {
        const storageRefDocument = ref(storage, `users/documents/${userId}/document.jpg`);
        await deleteObject(storageRefDocument);
    } catch (error) {
        console.error('Error al eliminar imagen de documento:', error);
    }
};