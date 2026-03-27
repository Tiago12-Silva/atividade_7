import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Login from './screens/LoginScreen';
import CadastroUsuario from './screens/CadastroUsuarioScreen';
import ListaContatos from './screens/ListaContatosScreen';
import CadastroContato from './screens/CadastroContatoScreen';
import EditarContato from './screens/EditarContatoScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="CadastroUsuario" component={CadastroUsuario} />
        <Stack.Screen name="ListaContatos" component={ListaContatos} />
        <Stack.Screen name="CadastroContato" component={CadastroContato} />
        <Stack.Screen name="EditarContato" component={EditarContato} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}