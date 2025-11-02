import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>¡Bienvenido a mi Aplicacion!</Text>
      <Link href="/login" style={styles.button}>
      <Text>Iniciar Sesion</Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: '#aaaa',
  },

  button: {
    marginTop: 20,
    padding: 10,
    backgroundColor: '#007aff',
    borderRadius: 5,

  },
  text: {
    fontSize: 20,
  },

});