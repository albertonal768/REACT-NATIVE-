import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function App() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [mayor, setMayor] = useState(null);

  const calcularMayor = () => {
    const a = Number(num1);
    const b = Number(num2);
    if (Number.isNaN(a) || Number.isNaN(b)) {
      setMayor('Ingresa dos números válidos');
      return;
    }
    setMayor(a > b ? a : b);
  };

  const limpiar = () => {
    setNum1('');
    setNum2('');
    setMayor(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.titulo}>Máximo de dos números</Text>

        <Text style={styles.label}>Número 1:</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={num1}
          onChangeText={setNum1}
          placeholder="Ingrese un entero"
        />

        <Text style={styles.label}>Número 2:</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={num2}
          onChangeText={setNum2}
          placeholder="Ingrese otro entero"
        />

        <View style={styles.botonRow}>
          <Button title="Calcular" onPress={calcularMayor} />
          <View style={styles.spacer} />
          <Button title="Limpiar" onPress={limpiar} color="#888" />
        </View>

        {mayor !== null && (
          <Text style={styles.resultado}>
            {typeof mayor === 'number'
              ? `El máximo es: ${mayor}`
              : mayor}
          </Text>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20, paddingTop: 60 },
  titulo: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  label: { fontSize: 16, marginTop: 12 },
  input: {
    borderWidth: 1,
    borderColor: '#bbb',
    borderRadius: 6,
    paddingHorizontal: 10,
    height: 40,
    marginTop: 6,
  },
  botonRow: { flexDirection: 'row', alignItems: 'center', marginTop: 16 },
  spacer: { width: 10 },
  resultado: { marginTop: 20, fontSize: 18, fontWeight: 'bold' },
});