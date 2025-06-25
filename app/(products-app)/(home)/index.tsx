import { ThemedText } from '@/presentation/theme/components/ThemedText';
import { View } from 'react-native';

const HomeScreen = () => {
  return (
    <View>
      <ThemedText>Esto es una home de prueba, 
        deberia reemplazar aca con mi home. 
        Yo puse el (products-app) porque es la carpeta que contiene la home.
        Y el (home) porque es el nombre de la home.
      </ThemedText>
    </View>
  );
};

export default HomeScreen;