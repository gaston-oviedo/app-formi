import * as SecureStore from 'expo-secure-store';
import { Alert } from 'react-native';
export class SecureStorageAdapter {

    static async setItem(key: string, value: string) {
        try {
            await SecureStore.setItemAsync(key, value);
        } catch (error) {
            Alert.alert('Error', 'Error al guardar la información');
        }
    }

    static async getItem(key: string) {
        try {
            return await SecureStore.getItemAsync(key);
        } catch (error) {
            Alert.alert('Error', 'Error al obtener la información');
            return null
        }

    }

    static async removeItem(key: string) {
        try {
            await SecureStore.deleteItemAsync(key);
        } catch (error) {
            Alert.alert('Error', 'Error al eliminar la información');
        }

    }
}