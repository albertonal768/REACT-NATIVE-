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
    if (n >= 10) {
      precioUnitario = 0.80;
    } else if (n > 50 && n < 100) {
      precioUnitario = 1.20;
    } else if (n >= 30 && n <= 50) {
      precioUnitario = 1.50;
    } else {
      // menos de 30
      precioUnitario = 2.10;
    }

    // Nota: el segundo rango tiene un detalle: "menos de 100 pero más de 50"
    // Equivale a 51..99. Si se quiere incluir 100, debería ajustarse: n <= 99.
    // Aquí se respeta la descripción dada.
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
        <Text style={styles.titulo}>Costo de lápices de colores</Text>

        <Text style={styles.label}>Cantidad de lápices:</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={cantidad}
          onChangeText={setCantidad}
          placeholder="Ej: 25"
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
                <Text>Precio unitario: {resultado.precioUnitario.toFixed(2)} pesos</Text>
                <Text>Total a pagar: {resultado.total.toFixed(2)} pesos</Text>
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
  input: { borderWidth: 1, borderColor: '#bbb', borderRadius: 6, paddingHorizontal: 10, height: 40 },
  botonRow: { flexDirection: 'row', alignItems: 'center', marginTop: 12 },
  spacer: { width: 10 },
  resultado: { marginTop: 20, padding: 12, backgroundColor: '#f0f0f0', borderRadius: 6 },
  error: { color: 'red', fontWeight: 'bold' }
});