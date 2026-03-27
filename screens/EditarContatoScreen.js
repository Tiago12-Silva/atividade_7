import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function EditarContato({ route, navigation }) {
  const { contato } = route.params;

  const [nome, setNome] = useState(contato.nome);
  const [email, setEmail] = useState(contato.email || '');
  const [telefone, setTelefone] = useState(contato.telefone);

  return (
    <View>
      <Text>Editar Contato</Text>

      <TextInput value={nome} onChangeText={setNome} />
      <TextInput value={email} onChangeText={setEmail} />
      <TextInput value={telefone} onChangeText={setTelefone} />

      <Button title="Alterar" onPress={() => navigation.goBack()} />
      <Button title="Excluir" onPress={() => navigation.goBack()} />
    </View>
  );
}