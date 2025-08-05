import { StatusBar } from 'expo-status-bar';
import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';

export default function App() {
  return (
      <ScrollView style={styles.scroll}>
        <Image
            source={require('./assets/plano.jpg')}
            style={styles.imagem} ></Image>

        <Text style={styles.texto1}>Eduarda Masson Costa</Text>

        <Image
            source={require('./assets/perfil.png')}
            style={styles.perfil} ></Image>
        <Text style={styles.text}>Sou uma estudante proativa e estou sempre em busca de novos desafios que contribuam para meu crescimento profissional e pessoal.</Text>
        <StatusBar style="auto" />
      </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 30,
  },
  scroll: {
    backgroundColor: 'black',
  },
  texto1: {
    color: 'white',
    fontSize: 30,
    paddingTop: 20,
    paddingLeft: 50,
  },
  text: {
    color: 'white',
    marginLeft: 20,
    marginRight: 20,
    marginTop: 20,
  },
  imagem: {
    paddingTop: 70,
    width: '100%',
    height: '100%',

  },
  perfil: {
    width: 100,
    height: 100,
    marginLeft: 150,
  }

});
