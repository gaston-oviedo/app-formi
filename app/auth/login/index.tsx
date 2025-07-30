import { useAuthStore } from '@/presentation/auth/store/useAuthStore';
import ThemedButton from '@/presentation/theme/components/ThemedButton';
import ThemedLink from '@/presentation/theme/components/ThemedLink';
import { ThemedText } from '@/presentation/theme/components/ThemedText';
import ThemedTextInput from '@/presentation/theme/components/ThemedTextInput';
import { useThemeColor } from '@/presentation/theme/hooks/useThemeColor';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Image, KeyboardAvoidingView, ScrollView, TouchableOpacity, View, useWindowDimensions } from 'react-native';

const LogingScreen = () => {
    const { login, forgotPassword, errorMessage } = useAuthStore()
    const { width: screenWidth, height: screenHeight } = useWindowDimensions();
    const backgroundColor = useThemeColor({}, 'background')
    const [isPosting, setIsPosting] = useState(false)
    const [isForgotPasswordLoading, setIsForgotPasswordLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [form, setForm] = useState({
        email: '',
        password: ''
    })

    const onLogin = async () => {
        const { email, password } = form
        console.log(email, password);
        if (email.length === 0 || password.length === 0) {
            Alert.alert('Error', 'Completar Campos');
            return;
        }

        setIsPosting(true);
        const wasSuccessful = await login(email, password);
        setIsPosting(false);

        if (wasSuccessful) {
            router.replace('/');
            return
        }
        
        Alert.alert('Error', errorMessage || 'Credenciales incorrectas');
    }

    const handleForgotPassword = async () => {
      const { email } = form
      if (!email) {
          Alert.alert('Error', 'Por favor ingresa tu email para recuperar la contraseña');
          return;
      }

      setIsForgotPasswordLoading(true);

      try {
          const success = await forgotPassword(email);
          if (success) {
              Alert.alert(
                  'Email enviado', 
                  'Se envió un email de recuperación a tu correo. Revisa tu bandeja de entrada o spam.',
                  [{ text: 'OK' }]
              );
          } else {
              Alert.alert('Error al enviar email de recuperación');
          }
      } catch (error: any) {
          Alert.alert('Error', error.message || 'Error al enviar email de recuperación');
      } finally {
          setIsForgotPasswordLoading(false);
      }
    };
    return (
        <KeyboardAvoidingView behavior='padding' style={{ flex: 1 }}>
            <ScrollView style={{ paddingHorizontal: 40, backgroundColor: backgroundColor }} keyboardShouldPersistTaps="handled">
              {/*View para la imagen */}
              <View style={{
                  flex: 1, 
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 30,
                  paddingTop: screenHeight * 0.1,
                }}>
                <Image 
                    source={require('../../../assets/images/logo.jpeg')}
                    style={{
                      width: screenWidth * 0.6, 
                      height: screenHeight * 0.3, 
                      maxWidth: 300,
                      maxHeight: 200,
                    }}
                    resizeMode="contain"
                />
              </View>

                {/*View para el texto */}
                <View style={{
                    marginTop: 10,
                    marginBottom: 10,
                }}>
                    <ThemedText type='title'>Ingresar</ThemedText>
                    <ThemedText style={{ color: 'gray' }}>Por favor ingresá tus datos para continuar</ThemedText>
                </View>

                {/*View para las cajas de texto de mail y password */}
                <View style={{ marginTop: 20 }}>
                    <ThemedTextInput
                        placeholder='Email'
                        keyboardType='email-address'
                        autoCapitalize='none'
                        icon='mail-outline'

                        value={form.email}
                        onChangeText={(value) => setForm({ ...form, email: value })}
                    />
                    <ThemedTextInput
                        placeholder='Contraseña'
                        secureTextEntry={!showPassword}
                        autoCapitalize='none'
                        icon='lock-closed-outline'
                        value={form.password}
                        onChangeText={(value) => setForm({ ...form, password: value })}
                        rightIcon={showPassword ? 'eye-off-outline' : 'eye-outline'}
                        onRightIconPress={() => setShowPassword(!showPassword)}
                    />
                </View>

                {/* Link "Olvidé mi contraseña" */}
                <TouchableOpacity 
                    style={{
                      alignItems: 'flex-end',
                      marginBottom: 20,
                    }}
                    onPress={handleForgotPassword}
                    disabled={isForgotPasswordLoading}
                >
                  <ThemedText 
                    type="link" 
                    style={{
                      fontSize: 14,
                      textDecorationLine: 'underline',
                    }}>
                      {isForgotPasswordLoading ? 'Enviando...' : '¿Olvidaste tu contraseña?'}
                    </ThemedText>
                </TouchableOpacity>

                {/*View para tener un espacio en blanco antes del boton*/}
                <View style={{ marginTop: 20 }} />

                {/*Boton de ingresar. Si isPosting es true no deja que se aprete el boton de nuevo para no repetir requests */}
                <ThemedButton icon='arrow-forward-outline' onPress={onLogin} disabled={isPosting}>
                    Ingresar
                </ThemedButton>

                {/*View para tener un espacio en blanco despues del boton*/}
                <View style={{ marginTop: 50 }} />

                {/*Texto con enlace a registro */}
                <View style={{
                    flexDirection: 'row', justifyContent: 'center', alignItems: 'center'
                }}
                >
                    <ThemedText>No tenes cuenta?</ThemedText>
                    <ThemedLink href='/auth/register' style={{ marginHorizontal: 5 }}>Crear Cuenta</ThemedLink>
                </View>

            </ScrollView>
        </KeyboardAvoidingView>
    )
}

export default LogingScreen