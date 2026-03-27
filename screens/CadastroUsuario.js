import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function CadastroUsuario({ navigation }) {
  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  return (
    <View>
      <Text>Cadastro de Usuário</Text>

      <TextInput placeholder="Nome" onChangeText={setNome} />
      <TextInput placeholder="CPF" onChangeText={setCpf} />
      <TextInput placeholder="Email" onChangeText={setEmail} />
      <TextInput placeholder="Senha" onChangeText={setSenha} />

      <Button title="Salvar" onPress={() => navigation.goBack()} />
    </View>
  );
}