import { StyleSheet, Text, View, Image, Button, Alert } from 'react-native';

export default function Home() {
  return (
    <View style={styles.container}>

      <Text style={styles.nome}>Pedro Henrique Lins</Text>

      <Text style={styles.curso}>
        Estudante de Sistemas de Informação
      </Text>

      <Text style={styles.frase}>
        "Nunca desista dos seus sonhos"
      </Text>

      <Image
        source={require('../assets/images/90732961.jfif')}
        style={styles.imagem}
      />

      <Button
        title="Clique aqui"
        onPress={() => Alert.alert('Bem-vindo ao meu app!')}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#dbeafe', // azul clarinho (mais bonito)
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  nome: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1e3a8a',
    marginBottom: 10,
  },

  curso: {
    fontSize: 16,
    color: '#374151',
    marginBottom: 10,
  },

  frase: {
    fontSize: 14,
    fontStyle: 'italic',
    color: '#6b7280',
    marginBottom: 20,
    textAlign: 'center',
  },

  imagem: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#1e3a8a',
  },
});