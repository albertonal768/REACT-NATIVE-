import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, FlatList } from 'react-native';

export default function App() {
  const [numero, setNumero] = useState('');
  const [tabla, setTabla] = useState([]);

  const generarTabla = () => {
    const n = parseInt(numero, 10);
    if (isNaN(n)) {
      setTabla([]);
      return;
    }
    const resultados = [];
    for (let i = 1; i <= 10; i++) {
      resultados.push({ key: String(i), texto: `${n} x ${i} = ${n * i}` });
    }
    setTabla(resultados);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Número:</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={numero}
        onChangeText={setNumero}
        placeholder="Introduce un número"
      />
      <Button title="Mostrar tabla" onPress={generarTabla} />
      <FlatList
        data={tabla}
        renderItem={({ item }) => (
          <Text style={styles.text}>{item.texto}</Text>
        )}
        keyExtractor={(item) => item.key}
        style={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  label: {
    fontSize: 18,
    marginBottom: 8,
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    paddingHorizontal: 8,
    marginBottom: 12,
  },
  text: {
    fontSize: 18,
    paddingVertical: 4,
  },
  list: {
    marginTop: 12,
  },
});