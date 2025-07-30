import { useAuthStore } from '@/presentation/auth/store/useAuthStore'
import { useThemeColor } from '@/presentation/theme/hooks/useThemeColor'
import { Redirect, Stack } from 'expo-router'
import React, { useEffect } from 'react'
import { ActivityIndicator, View } from 'react-native'


const CheckAuthenticationLayout = () => {
    const { status, checkStatus } = useAuthStore()
    const backgroundColor = useThemeColor({}, 'background')

    //este efect solo se ejecuta una vez, cuando se carga la app ya que no tiene dependencias. 
    //si no se pone el useEffect, el status se actualiza cada vez que se renderiza el componente. 
    useEffect(() => {
        checkStatus();
    }, [])

    if (status === 'checking') {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', marginBottom: 5 }}>
                <ActivityIndicator />
            </View>
        )
    }

    if (status === 'unauthenticated') {
        //aca se puede guardar la ruta del usuario asi puedo redireccionarlo luego de que se loguee
        return <Redirect href='/auth/login' />
    }

    return (
        <Stack
            screenOptions={{
                 headerShadowVisible: false,
                 headerStyle: {
                     backgroundColor: backgroundColor
                 },
                 contentStyle: {
                     backgroundColor: backgroundColor
                 }
             }}
         >
             <Stack.Screen
                 name="(home)/index"
                 options={{
                     title: 'Pagina Principal',
                 }}
             />

        </Stack>
    )


}

export default CheckAuthenticationLayout