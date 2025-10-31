import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, Button, StyleSheet, Alert, ScrollView } from 'react-native';

export default function App() {
  const [nums, setNums] = useState(['', '', '', '', '']);
  const [max, setMax] = useState(null);

  const handleChange = (index, value) => {
    const next = [...nums];
    next[index] = value;
    setNums(next);
  };

  const calcularMax = () => {
    const parsed = nums.map(n => Number(n));
    if (parsed.some(v => Number.isNaN(v))) {
      Alert.alert('Error', 'Por favor ingresa cinco números válidos.');
      return;
    }
    const m = Math.max(...parsed);
    setMax(m);
  };

  const limpiar = () => {
    setNums(['', '', '', '', '']);
    setMax(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.titulo}>Máximo de cinco números</Text>
        {nums.map((val, idx) => (
          <View key={idx} style={styles.inputRow}>
            <Text style={styles.etiqueta}>Número {idx + 1}:</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={val}
              onChangeText={(v) => handleChange(idx, v)}
              placeholder="0"
            />
          </View>
        ))}
        <View style={styles.botonRow}>
          <Button title="Calcular máximo" onPress={calcularMax} />
          <View style={styles.spacer} />
          <Button title="Limpiar" onPress={limpiar} color="#888" />
        </View>
        {max !== null && (
          <Text style={styles.resultado}>El máximo ingresado es: {max}</Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20, paddingTop: 40 },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  inputRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  etiqueta: { width: 110, fontSize: 16 },
  input: { flex: 1, borderWidth: 1, borderColor: '#bbb', borderRadius: 6, paddingHorizontal: 10, height: 40 },
  botonRow: { flexDirection: 'row', alignItems: 'center', marginTop: 14 },
  spacer: { width: 10 },
  resultado: { marginTop: 20, fontSize: 18, fontWeight: 'bold' },
});