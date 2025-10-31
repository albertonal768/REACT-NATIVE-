import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function App() {
  const [entrada, setEntrada] = useState('');
  const [calificacion, setCalificacion] = useState(null);
  const [error, setError] = useState(null);
  const [esperando, setEsperando] = useState(true);

  const verificarCalificacion = () => {
    const num = Number(entrada);
    if (Number.isNaN(num)) {
      setError('Ingresa un número válido');
      return;
    }
    if (num < 0 || num > 10) {
      setError('La calificación debe estar entre 0 y 10. Inténtalo de nuevo.');
      setEntrada('');
      return;
    }
    setCalificacion(num);
    setError(null);
    setEsperando(false);
  };

  const reiniciar = () => {
    setEntrada('');
    setCalificacion(null);
    setError(null);
    setEsperando(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {esperando ? (
          <>
            <Text style={styles.titulo}>Ingrese una calificación (0 a 10)</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={entrada}
              onChangeText={setEntrada}
              placeholder="Ej: 7.5"
            />
            <Button title="Enviar" onPress={verificarCalificacion} />
            {error ? <Text style={styles.error}>{error}</Text> : null}
          </>
        ) : (
          <>
            <Text style={styles.titulo}>Calificación válida ingresada</Text>
            <Text style={styles.resultado}>Calificación: {calificacion}</Text>
            <Button title="Reiniciar" onPress={reiniciar} />
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20, justifyContent: 'center', alignItems: 'center' },
  titulo: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  input: {
    width: '80%', borderWidth: 1, borderColor: '#bbb', borderRadius: 6,
    paddingHorizontal: 10, height: 40, marginBottom: 12
  },
  error: { color: 'red', marginTop: 8 },
  resultado: { fontSize: 18, marginVertical: 12 },
});