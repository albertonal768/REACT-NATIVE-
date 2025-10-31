import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  // Suma de los cuadrados de los primeros 100 enteros: 1^2 + 2^2 + ... + 100^2
  // Fórmula cerrada: n(n+1)(2n+1)/6, con n = 100
  const n = 100;
  const sumaCuadrados = useMemo(() => n * (n + 1) * (2 * n + 1) / 6, [n]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Suma de cuadrados</Text>
      <Text style={styles.result}>La suma de los cuadrados de los 100 primeros enteros es:</Text>
      <Text style={styles.value}>{sumaCuadrados}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  result: {
    fontSize: 16,
  },
  value: {
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 8,
  },
});