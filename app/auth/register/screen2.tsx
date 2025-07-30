import { uploadRegisterImages } from "@/core/storage/actions/firebase-storage";
import { useAuthStore } from "@/presentation/auth/store/useAuthStore";
import { useCameraStore } from "@/presentation/camera/store/useCameraStore";
import ThemedButton from "@/presentation/theme/components/ThemedButton";
import { ThemedText } from "@/presentation/theme/components/ThemedText";
import { useThemeColor } from "@/presentation/theme/hooks/useThemeColor";
import { router } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Alert, Image, ScrollView, useWindowDimensions, View } from "react-native";

const RegisterStep2 = () => {
    const { selectedImages, clearImages } = useCameraStore()
    const backgroundColor = useThemeColor({}, 'background')
    const { width: screenWidth, height: screenHeight } = useWindowDimensions();
    const { user, registerSteps } = useAuthStore()
    const [isUploading, setIsUploading] = useState(false)

    const handleGoToCamera = () => {
        // Si hay imágenes seleccionadas, limpiar el store de camara antes de ir a la camara
        if (selectedImages && selectedImages.length > 0) {
           clearImages()
        }
        router.push('/camera')
    }

    const handleGoToNextStep = async () => {
        if (selectedImages && selectedImages.length > 0) {
            await handleUploadImage(selectedImages[0]);
        }
        router.replace('/auth/register/screen3')
    }

    const handleUploadImage = async (imageUri: string) => {
        try {
          setIsUploading(true);

          if (user) {
            // Subir imagen a Firebase Storage
            const storageProfilePictureURL = await uploadRegisterImages(user.id, imageUri, 'profile')

            // Guardar URL del Storage en Firestore (tabla de user) y en el store local
            registerSteps('photoURL', storageProfilePictureURL)
          }
        } catch (error: any) {
          Alert.alert('Error', error.message || 'Error al subir la imagen');
        } finally {
          clearImages();
          setIsUploading(false);
        }
      };

    if (isUploading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color="#0000ff" />
            </View>
        )
    }

    return (
        <ScrollView style={{ paddingHorizontal: 40, backgroundColor: backgroundColor }}>

              {/*View para el texto */}
              <View style={{ 
                paddingTop: screenHeight * 0.1,
                marginBottom: 10,
                }}>
                  <ThemedText type='title'>Crear Cuenta - Paso 2/3</ThemedText>
                  <ThemedText style={{ color: 'gray', fontWeight: 'bold', fontSize: 20, marginTop: 10 }}>Subí una foto de perfil</ThemedText>
                  <ThemedText style={{ color: 'gray', marginTop: 5 }}>Esto ayudará a generar confianza entre los usuarios.</ThemedText>
              </View>

            <View style={{
                flex: 1, 
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 30,
                paddingTop: 30,
              }}>
                <Image 
                    source={
                        selectedImages && selectedImages.length > 0 ? { uri: selectedImages[0] } : require('../../../assets/images/default-avatar-profile.jpg')
                    }
                    style={{
                        width: screenWidth * 0.6, 
                        height: screenHeight * 0.30, 
                        maxWidth: 300,
                        maxHeight: 200,
                        borderRadius: 20,
                    }}
                    resizeMode="cover"
                />
            </View>
              {/*View para tener un espacio en blanco antes del boton*/}
              <View style={{ marginTop: 20 }} />

              {/*Boton de Camara */}
              <ThemedButton icon='camera-outline' onPress={() => handleGoToCamera()}>
                {selectedImages && selectedImages.length > 0 ? 'Cambiar foto' : 'Tomar o elegir foto'}
              </ThemedButton>

              <View style={{ marginTop: 100 }} />

              {/*Boton de Saltar paso */}
              <ThemedButton icon='arrow-forward-outline' onPress={() => handleGoToNextStep()}>
                  {selectedImages && selectedImages.length > 0 ? 'Siguiente paso' : 'Saltar paso'}
              </ThemedButton>

        </ScrollView>
    )   
}

export default RegisterStep2;