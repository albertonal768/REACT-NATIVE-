import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';

export default function App() {
  const lista = [3, 7, 2, 9, 12, 5, 1];

  const [entrada, setEntrada] = useState('');
  const [resultado, setResultado] = useState(null);

  const obtenerAntesDeConBucle = () => {
    const num = Number(entrada);
    if (Number.isNaN(num)) {
      setResultado({ error: 'Ingresa un número entero válido' });
      return;
    }

    let indice = -1;
    for (let i = 0; i < lista.length; i++) {
      if (lista[i] === num) {
        indice = i;
        break;
      }
    }

    let antes;
    if (indice === -1) {
      antes = [];
      for (let i = 0; i < lista.length; i++) {
        antes.push(lista[i]);
      }
      setResultado({ mensaje: 'El número no se encontró. Mostrando toda la lista.', antes });
    } else {
      antes = [];
      for (let i = 0; i < indice; i++) {
        antes.push(lista[i]);
      }
      setResultado({ indice, antes });
    }
  };

  const limpiar = () => setResultado(null);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.titulo}>Elementos antes del número dado (con bucle for)</Text>

        <Text style={styles.label}>Ingresa un número:</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={entrada}
          onChangeText={setEntrada}
          placeholder="Ej: 9"
        />

        <View style={styles.botonRow}>
          <Button title="Mostrar anteriores" onPress={obtenerAntesDeConBucle} />
          <View style={styles.spacer} />
          <Button title="Limpiar" onPress={limpiar} color="#888" />
        </View>

        {resultado && (
          <View style={styles.resultado}>
            {resultado.error ? (
              <Text style={styles.error}>{resultado.error}</Text>
            ) : (
              <>
                {resultado.mensaje && <Text style={styles.note}>{resultado.mensaje}</Text>}
                {resultado.indice !== undefined && (
                  <>
                    <Text>Índice de la cantidad introducida: {resultado.indice}</Text>
                    <Text>Elementos antes: {resultado.antes.join(', ') || '(ninguno)'}</Text>
                  </>
                )}
                {resultado.antes && resultado.antes.length === 0 && (
                  <Text>Ningún elemento antes del índice.</Text>
                )}
              </>
            )}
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
  label: { fontSize: 16, marginBottom: 6 },
  input: { borderWidth: 1, borderColor: '#bbb', borderRadius: 6, paddingHorizontal: 10, height: 40 },
  botonRow: { flexDirection: 'row', alignItems: 'center', marginTop: 12 },
  spacer: { width: 10 },
  resultado: { marginTop: 20, padding: 12, backgroundColor: '#f0f0f0', borderRadius: 6 },
  error: { color: 'red', fontWeight: 'bold' },
  note: { fontStyle: 'italic', marginBottom: 6 }
});