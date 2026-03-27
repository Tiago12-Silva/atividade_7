import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function Login({ navigation }) {
  const [login, setLogin] = useState('');
  const [senha, setSenha] = useState('');

  return (
    <View>
      <Text>Login</Text>

      <TextInput placeholder="Login" onChangeText={setLogin} />
      <TextInput placeholder="Senha" secureTextEntry onChangeText={setSenha} />

      <Button title="Entrar" onPress={() => navigation.navigate('ListaContatos')} />
      <Button title="Cadastre-se" onPress={() => navigation.navigate('CadastroUsuario')} />
    </View>
  );
}