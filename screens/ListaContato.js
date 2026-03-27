import React, { useState } from 'react';
import { View, Text, Button, FlatList, TouchableOpacity } from 'react-native';

export default function ListaContatos({ navigation }) {

  const [contatos, setContatos] = useState([
    { id: 1, nome: 'Marcos Andrade', telefone: '81 988553424' },
    { id: 2, nome: 'Patrícia Tavares', telefone: '81 998765332' },
    { id: 3, nome: 'Rodrigo Antunes', telefone: '81 987765525' }
  ]);

  return (
    <View>
      <Text>Lista de Contatos</Text>

      <FlatList
        data={contatos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => navigation.navigate('EditarContato', { contato: item })}>
            <Text>{item.nome} - {item.telefone}</Text>
          </TouchableOpacity>
        )}
      />

      <Button title="+" onPress={() => navigation.navigate('CadastroContato')} />
    </View>
  );
}