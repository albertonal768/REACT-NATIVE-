import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function App() {
  const [horas, setHoras] = useState('40');
  const [resultado, setResultado] = useState(null);

  const calcularSalario = () => {
    const h = Number(horas);
    if (Number.isNaN(h) || h < 0) {
      setResultado({ error: 'Ingresa una cantidad válida de horas' });
      return;
    }

    const tarifaBase = 14.0;
    const horaExtra = 26.0;
    let salarioBase = 0;
    let horasExtra = 0;
    let total = 0;

    if (h <= 40) {
      salarioBase = h * tarifaBase;
      horasExtra = 0;
      total = salarioBase;
    } else {
      salarioBase = 40 * tarifaBase;
      horasExtra = h - 40;
      const extras = horasExtra * horaExtra;
      total = salarioBase + extras;
    }

    setResultado({
      horasTrabajadas: h,
      salarioBase,
      horasExtra,
      total
    });
  };

  const limpiar = () => setResultado(null);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.titulo}>Salario con horas extras</Text>

        <Text style={styles.label}>Horas trabajadas en la semana/quincena (según tu cálculo):</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={horas}
          onChangeText={setHoras}
          placeholder="Ej: 42"
        />

        <View style={styles.botonRow}>
          <Button title="Calcular" onPress={calcularSalario} />
          <View style={styles.spacer} />
          <Button title="Limpiar" onPress={limpiar} color="#888" />
        </View>

        {resultado && (
          <View style={styles.resultado}>
            {resultado.error ? (
              <Text style={styles.error}>{resultado.error}</Text>
            ) : (
              <>
                <Text>Horas trabajadas: {resultado.horasTrabajadas}</Text>
                <Text>Salario base (40 h o menos): {resultado.salarioBase.toFixed(2)}</Text>
                <Text>Horas extra: {resultado.horasExtra}</Text>
                <Text>Total a pagar: {resultado.total.toFixed(2)}</Text>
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
  botonRow: { flexDirection: 'row', alignItems: 'center', marginTop: 14 },
  spacer: { width: 10 },
  resultado: { marginTop: 20, padding: 12, backgroundColor: '#f0f0f0', borderRadius: 6 },
  error: { color: 'red', fontWeight: 'bold' }
});