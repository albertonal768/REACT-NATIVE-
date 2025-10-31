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

    const tarifaBase = 50;
    const tarifaExtra = 70;
    let salarioTotal;

    if (h <= 40) {
      salarioTotal = h * tarifaBase;
    } else {
      const horasExtras = h - 40;
      salarioTotal = (40 * tarifaBase) + (horasExtras * tarifaExtra);
    }

    setResultado({
      horasTrabajadas: h,
      salarioTotal
    });
  };

  const limpiar = () => setResultado(null);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.titulo}>Salario por horas trabajadas</Text>

        <Text style={styles.label}>Horas trabajadas en la semana:</Text>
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
                <Text>Salario total: ${resultado.salarioTotal.toFixed(2)}</Text>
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