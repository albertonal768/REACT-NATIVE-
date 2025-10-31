import React, { useState } from 'react';
import { SafeAreaView, View, Text, Button, StyleSheet, ScrollView } from 'react-native';

export default function App() {
  const [resultado, setResultado] = useState(null);

  const imprimirNumeros = () => {
    let linea = '';
    let salida = [];
    for (let i = 1; i <= 30; i++) {
      linea += i;
      if (i % 7 === 0) {
        salida.push(linea);
        linea = '';
      } else {
        linea += ' ';
      }
    }
    if (linea.length > 0) salida.push(linea);
    setResultado(salida);
  };

  const limpiar = () => setResultado(null);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.titulo}>Números 1 a 30 con salto cada 7</Text>
        <View style={styles.botonRow}>
          <Button title="Generar" onPress={imprimirNumeros} />
          <View style={styles.spacer} />
          <Button title="Limpiar" onPress={limpiar} color="#888" />
        </View>
        {resultado && (
          <View style={styles.resultado}>
            {resultado.map((linea, idx) => (
              <Text key={idx} style={styles.linea}>{linea}</Text>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20, paddingTop: 60 },
  titulo: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  botonRow: { flexDirection: 'row', alignItems: 'center', marginTop: 12 },
  spacer: { width: 10 },
  resultado: { marginTop: 20, padding: 12, backgroundColor: '#f0f0f0', borderRadius: 6 },
  linea: { fontSize: 16, paddingVertical: 2 }
});