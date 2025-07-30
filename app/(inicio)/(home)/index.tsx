import { deleteUserAccount } from '@/core/auth/actions/remove-acount';
import { auth } from '@/core/config/firebase';
import { useAuthStore } from '@/presentation/auth/store/useAuthStore';
import ThemedButton from '@/presentation/theme/components/ThemedButton';
import { ThemedText } from '@/presentation/theme/components/ThemedText';
import { useThemeColor } from '@/presentation/theme/hooks/useThemeColor';
import { useUserStore } from '@/presentation/user/store/userInfoStore';
import { router } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, Alert, Image, ScrollView, useWindowDimensions, View } from 'react-native';

const HomeScreen = () => {
  const backgroundColor = useThemeColor({}, 'background')
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();
  const { userData, fetchUserData, clearUserData } = useUserStore();
  const { user, logout } = useAuthStore()

  useEffect(() => {
    if (user) {
      fetchUserData(user.id);
      console.log('userData', userData);
    }
  }, [user]);

  if (!userData) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }
  
  const handleLogout = async () => {
    Alert.alert('Cerrar Sesión', '¿Estás seguro de querer cerrar sesión?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Cerrar sesión', onPress: () => {
        doLogout();
      } }
    ])
  }

  const doLogout = async () => {
    await logout();
    clearUserData();
    router.push('/auth/login');
  }

  const handleDeleteAccount = async () => {
    try {
      const userId = auth.currentUser?.uid;
      if (!userId) throw new Error('No hay usuario autenticado');

      Alert.alert('Eliminar cuenta', '¿Estás seguro de querer eliminar tu cuenta?', [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Eliminar', onPress: async () => {
          await deleteUserAccount(userId); // Intenta eliminar la cuenta
          Alert.alert('Cuenta eliminada', 'Tu cuenta ha sido eliminada correctamente.');
          router.replace('/auth/login');
        } }
      ])
    } catch (error: any) {
      Alert.alert('Error', error.message || 'No se pudo eliminar la cuenta');
    }
  };

  return (
    <ScrollView style={{ paddingHorizontal: 40, backgroundColor: backgroundColor }}>

          {/*View para el texto */}
          <View style={{ 
            paddingTop: screenHeight * 0.05,
            marginBottom: 10,
            }}>
              <ThemedText type='title'>Home Temporal</ThemedText>
          </View>

        <View style={{
            flex: 1, 
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 10,
            paddingTop: 10,
          }}>
            <Image 
                source={
                  userData?.photoURL ? { uri: userData.photoURL } : require('../../../assets/images/default-avatar-profile.jpg')
                }
                style={{
                    width: screenWidth * 0.6, 
                    height: screenHeight * 0.30, 
                    maxWidth: 300,
                    maxHeight: 200,
                    borderRadius: 50,
                }}
                resizeMode="contain"
            />
        </View>

          <View style={{ marginTop: 10 }}>
            <ThemedText type="title">
              Datos de Usuario
            </ThemedText>
            <ThemedText style={{fontWeight: 'bold', fontSize: 16}}>Nombre:</ThemedText>
            <ThemedText style={{fontSize: 16}}>{userData.fullName || '-'}</ThemedText>
            <ThemedText style={{fontWeight: 'bold', fontSize: 16}}>Teléfono:</ThemedText>
            <ThemedText style={{fontSize: 16}}>{userData.phone || '-'}</ThemedText>
            <ThemedText style={{fontWeight: 'bold', fontSize: 16}}>Email:</ThemedText>
            <ThemedText style={{fontSize: 16}}>{userData.email || '-'}</ThemedText>
          </View>

          <View style={{ marginTop: 50 }} />

          {/*Boton de Log out */}
          <ThemedButton icon='log-out-outline' onPress={() => handleLogout()}>
            Cerrar sesión
          </ThemedButton>

          <View style={{ marginTop: 50 }} />

          {/*Boton de Eliminar cuenta */}
          <ThemedButton icon='trash-outline' onPress={() => handleDeleteAccount()}>
            Eliminar cuenta
          </ThemedButton>

    </ScrollView>
  );
};

export default HomeScreen;