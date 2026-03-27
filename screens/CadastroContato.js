import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function CadastroContato({ navigation }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');

  return (
    <View>
      <Text>Cadastro de Contato</Text>

      <TextInput placeholder="Nome" onChangeText={setNome} />
      <TextInput placeholder="Email" onChangeText={setEmail} />
      <TextInput placeholder="Telefone" onChangeText={setTelefone} />

      <Button title="Salvar" onPress={() => navigation.goBack()} />
    </View>
  );
}