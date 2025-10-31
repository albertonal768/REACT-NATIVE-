import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function App() {
  const [cantidad, setCantidad] = useState('1');
  const [resultado, setResultado] = useState(null);

  const calcularCosto = () => {
    const n = Number(cantidad);
    if (Number.isNaN(n) || n <= 0) {
      setResultado({ error: 'Ingresa una cantidad válida mayor a 0' });
      return;
    }

    let precioUnitario;
    if (n > 15) {
      precioUnitario = 85;
    } else if (n >= 11 && n <= 15) {
      precioUnitario = 92;
    } else {
      precioUnitario = 99;
    }

    const total = n * precioUnitario;

    setResultado({
      cantidad: n,
      precioUnitario,
      total
    });
  };

  const limpiar = () => setResultado(null);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.titulo}>Costo de balones de fútbol</Text>

        <Text style={styles.label}>Cantidad de balones:</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={cantidad}
          onChangeText={setCantidad}
          placeholder="Ej: 12"
        />

        <View style={styles.botonRow}>
          <Button title="Calcular" onPress={calcularCosto} />
          <View style={styles.spacer} />
          <Button title="Limpiar" onPress={limpiar} color="#888" />
        </View>

        {resultado && (
          <View style={styles.resultado}>
            {resultado.error ? (
              <Text style={styles.error}>{resultado.error}</Text>
            ) : (
              <>
                <Text>Cantidad: {resultado.cantidad}</Text>
                <Text>Precio unitario: {resultado.precioUnitario} pesos</Text>
                <Text>Total a pagar: {resultado.total} pesos</Text>
              </>
            )}
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20, paddingTop: 60 },
  titulo: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  label: { fontSize: 16, marginBottom: 6 },
  input: {
    borderWidth: 1, borderColor: '#bbb', borderRadius: 6, paddingHorizontal: 10, height: 40
  },
  botonRow: { flexDirection: 'row', alignItems: 'center', marginTop: 12 },
  spacer: { width: 10 },
  resultado: { marginTop: 20, padding: 12, backgroundColor: '#f0f0f0', borderRadius: 6 },
  error: { color: 'red', fontWeight: 'bold' }
});