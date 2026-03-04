import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const messages = [
  { id: '1', name: 'Berdine Galvão', msg: 'Faça mais daquilo que você ama..', time: '3m Fev', unread: 3, img: 'https://randomuser.me/api/portraits/women/44.jpg' },
  { id: '2', name: 'Tiago Silva', msg: 'Só o ódio', time: '5m fev', unread: 1, img: 'https://randomuser.me/api/portraits/men/32.jpg' },
  { id: '3', name: 'Stefane Argentina', msg: 'Já já eu chego', time: '1h fev', unread: 2, img: 'https://randomuser.me/api/portraits/women/65.jpg' },
  { id: '4', name: 'Gisela', msg: 'Amanhã vai ter aula sim!', time: '2h fev', unread: 1, img: 'https://randomuser.me/api/portraits/women/68.jpg' },
  { id: '5', name: 'Amandinha filha do PM', msg: 'Pode falar lindo', time: '5h fev', unread: 0, img: 'https://randomuser.me/api/portraits/women/12.jpg' },
  { id: '6', name: 'Querem Hapuque', msg: "Vai pra academia hoje?", time: 'Ontem', unread: 0, img: 'https://randomuser.me/api/portraits/women/50.jpg' },
  { id: '7', name: 'Professora Joseane', msg: 'Blz Tiago, Amanhã eu falo com vc', time: 'Ontem', unread: 0, img: 'https://randomuser.me/api/portraits/women/23.jpg' },
];

export default function MessagesScreen() {

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.img }} style={styles.avatar} />

      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.message}>{item.msg}</Text>
      </View>

      <View style={{ alignItems: 'flex-end' }}>
        <Text style={styles.time}>{item.time}</Text>

        {item.unread > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{item.unread}</Text>
          </View>
        )}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>

      <View style={styles.topShape} />

      <Text style={styles.title}>Mensagens dos contatos</Text>

      <View style={styles.headerRow}>
        <Text style={styles.link}>Marcar tudo como lido</Text>
        <Text style={styles.link}>Classificar por tempo ▼</Text>
      </View>

      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 90 }}
      />

      
      <View style={styles.bottomMenu}>
        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="home" size={22} color="#f70000" />
          <Text style={styles.menuText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="chatbubble" size={22} color="#ff0000" />
          <Text style={styles.menuTextActive}>Chat</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="mail" size={22} color="#ff1900" />
          <Text style={styles.menuText}>Mail</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="person" size={22} color="#ff0000" />
          <Text style={styles.menuText}>Profile</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F4F4',
    paddingTop: 60,
    paddingHorizontal: 20,
  },

  topShape: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 120,
    height: 120,
    backgroundColor: '#b1210b',
    borderBottomRightRadius: 120,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    alignSelf: 'center',
    marginBottom: 20,
  },

  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },

  link: {
    color: '#c13f1c',
    fontSize: 14,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 15,
    marginBottom: 12,
    elevation: 2,
  },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 15,
  },

  name: {
    fontWeight: 'bold',
    fontSize: 15,
  },

  message: {
    color: 'gray',
    fontSize: 13,
    marginTop: 3,
  },

  time: {
    fontSize: 12,
    color: 'gray',
  },

  badge: {
    backgroundColor: '#d50e00',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginTop: 5,
  },

  badgeText: {
    color: '#fff',
    fontSize: 12,
  },

  bottomMenu: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#fff',
    paddingVertical: 15,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    elevation: 10,
  },

  menuItem: {
    alignItems: 'center',
  },

  menuText: {
    fontSize: 12,
    marginTop: 4,
    color: '#000000',
  },

  menuTextActive: {
    fontSize: 12,
    marginTop: 4,
    color: '#000000',
    fontWeight: 'bold',
  },
});