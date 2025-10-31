import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function App() {
  const [respuesta, setRespuesta] = useState('');
  const [intentos, setIntentos] = useState(0);
  const [fin, setFin] = useState(false);

  const manejarRespuesta = () => {
    const r = (respuesta || '').trim().toUpperCase();
    setIntentos((n) => n + 1);
    if (r === 'N') {
      setFin(true);
    } else {
      setRespuesta('');
    }
  };

  if (fin) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>Programa finalizado. Se ingresó N.</Text>
        <Text style={styles.small}>Intentos: {intentos}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.prompt}>¿Desea continuar S/N?</Text>
      <TextInput
        style={styles.input}
        value={respuesta}
        onChangeText={setRespuesta}
        placeholder="Escribe S o N"
        autoCapitalize="characters"
      />
      <Button title="Aceptar" onPress={manejarRespuesta} />
      <Text style={styles.hint}>Intentos: {intentos}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  prompt: {
    fontSize: 20,
    marginBottom: 12,
    textAlign: 'center',
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    paddingHorizontal: 8,
    marginBottom: 12,
    textAlign: 'center',
  },
  hint: {
    marginTop: 12,
    textAlign: 'center',
    color: 'gray',
  },
  text: {
    textAlign: 'center',
    fontSize: 18,
  },
  small: {
    textAlign: 'center',
    fontSize: 12,
    color: 'gray',
    marginTop: 8,
  },
});