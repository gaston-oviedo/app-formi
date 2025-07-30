import { useAuthStore } from '@/presentation/auth/store/useAuthStore'
import ThemedButton from '@/presentation/theme/components/ThemedButton'
import ThemedLink from '@/presentation/theme/components/ThemedLink'
import { ThemedText } from '@/presentation/theme/components/ThemedText'
import ThemedTextInput from '@/presentation/theme/components/ThemedTextInput'
import { useThemeColor } from '@/presentation/theme/hooks/useThemeColor'
import { router } from 'expo-router'
import React, { useState } from 'react'
import { ActivityIndicator, Alert, Image, KeyboardAvoidingView, ScrollView, useWindowDimensions, View } from 'react-native'

const RegisterScreen = () => {
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();
  const { register, errorMessage } = useAuthStore()
  const backgroundColor = useThemeColor({}, 'background')
  const [isPosting, setIsPosting] = useState(false)
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
      name: '',
      cellphone: '',
      email: '',
      password: ''
  })

  const onRegister = async () => {
    const { name, cellphone, email, password } = form
    console.log(name, cellphone, email, password);
    if (name.length === 0 || cellphone.length === 0 || email.length === 0 || password.length === 0) {
        Alert.alert('Error', 'Completar los 4 campos');
        return;
    }

    setIsPosting(true);
    const wasSuccessful = await register(name, cellphone, email, password);
    setIsPosting(false);

    if (wasSuccessful) {
        router.replace('/auth/register/screen2');
        return
    }

    Alert.alert('Error', errorMessage || 'Error al crear la cuenta');
  }

  if (isPosting) {
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator size="large" color="#0000ff" />
        </View>
    )
  }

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
                    height: screenHeight * 0.25, 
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
                  <ThemedText type='title'>Crear Cuenta - Paso 1/3</ThemedText>
                  <ThemedText style={{ color: 'gray' }}>Por favor crea una cuenta para continuar</ThemedText>
              </View>

              {/*View para las cajas de texto de Nombre, Celular, mail y password */}
              <View style={{ marginTop: 20 }}>
                  <ThemedTextInput 
                    placeholder='Nombre Completo'
                    autoCapitalize='words' 
                    icon='person-outline'
                    value={form.name}
                    onChangeText={(value) => setForm({ ...form, name: value })}
                  />
                  <ThemedTextInput 
                    placeholder='Celular'
                    keyboardType='phone-pad'
                    autoCapitalize='none'
                    icon='phone-portrait-outline'
                    value={form.cellphone}
                    onChangeText={(value) => setForm({ ...form, cellphone: value })}
                  />
                  <ThemedText style={{ color: 'gray' }}>Sin 0 y sin 15. Ej: 353456789 </ThemedText>
                  <View style={{ marginTop: 20 }} />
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

              {/*View para tener un espacio en blanco antes del boton*/}
              <View style={{ marginTop: 20 }} />

              {/*Boton de Crear cuenta */}
              <ThemedButton icon='arrow-forward-outline' onPress={onRegister} disabled={isPosting}>
                  Siguiente Paso
              </ThemedButton>

              {/*View para tener un espacio en blanco despues del boton*/}
              <View style={{ marginTop: 50 }} />

              {/*Texto con enlace a registro */}
              <View style={{
                  flexDirection: 'row', justifyContent: 'center', alignItems: 'center'
              }}
              >
                  <ThemedText>Ya tenes cuenta?</ThemedText>
                  <ThemedLink href='/auth/login' style={{ marginHorizontal: 5 }}>Ingresar</ThemedLink>
              </View>

        </ScrollView>
      </KeyboardAvoidingView>
  )
}

export default RegisterScreen