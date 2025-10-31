import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function App() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [resultado, setResultado] = useState(null);

  const calcularMenor = () => {
    const a = Number(num1);
    const b = Number(num2);

    if (Number.isNaN(a) || Number.isNaN(b)) {
      setResultado({ error: 'Ingresa dos números enteros válidos' });
      return;
    }

    // Tomamos en cuenta que pueden ser enteros; la comparación funciona para any numeric value
    if (a < b) {
      setResultado({ menor: a, otro: b });
    } else if (b < a) {
      setResultado({ menor: b, otro: a });
    } else {
      setResultado({ menor: a, igual: true });
    }
  };

  const limpiar = () => setResultado(null);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.titulo}>Menor de dos números</Text>

        <Text style={styles.label}>Número 1 (entero):</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={num1}
          onChangeText={setNum1}
          placeholder="Ingrese un entero"
        />

        <Text style={styles.label}>Número 2 (entero):</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={num2}
          onChangeText={setNum2}
          placeholder="Ingrese otro entero"
        />

        <View style={styles.botonRow}>
          <Button title="Calcular menor" onPress={calcularMenor} />
          <View style={styles.spacer} />
          <Button title="Limpiar" onPress={limpiar} color="#888" />
        </View>

        {resultado && (
          <View style={styles.resultado}>
            {resultado.error ? (
              <Text style={styles.error}>{resultado.error}</Text>
            ) : resultado.igual ? (
              <Text>Ambos números son iguales: {resultado.menor}</Text>
            ) : (
              <>
                <Text> Número menor: {resultado.menor}</Text>
                <Text>Número mayor: {resultado.otro}</Text>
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