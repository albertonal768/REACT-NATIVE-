import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';

export default function App() {
  const TOTAL_ALUMNOS = 5;
  const CALIF_POR_AL = 3;

  const [alumnos, setAlumnos] = useState(
    Array.from({ length: TOTAL_ALUMNOS }, () => Array(CALIF_POR_AL).fill(''))
  );
  const [iAlumno, setIAlumno] = useState(0);
  const [iCal, setICal] = useState(0);
  const [promedios, setPromedios] = useState(null);
  const [error, setError] = useState(null);

  const ingresar = () => {
    const v = Number(alumnos[iAlumno][iCal]);
    if (Number.isNaN(v)) {
      setError('Dame un número válido');
      return;
    }
    if (v < 0 || v > 100) {
      setError('La nota debe estar entre 0 y 100');
      return;
    }

    const nuevos = alumnos.map((f, idx) =>
      idx === iAlumno ? f.map((val, j) => (j === iCal ? String(v) : val)) : f
    );
    setAlumnos(nuevos);
    setError(null);

    const siguienteCal = iCal + 1;
    if (siguienteCal < CALIF_POR_AL) {
      setICal(siguienteCal);
    } else {
      setIAlumno(iAlumno + 1);
      setICal(0);
    }

    if (iAlumno === TOTAL_ALUMNOS - 1 && siguienteCal >= CALIF_POR_AL) {
      calcularPromedios(nuevos);
    }
  };

  const calcularPromedios = (datos) => {
    const p = datos.map((fila) => {
      const sum = fila.reduce((a, b) => a + (Number(b) || 0), 0);
      const cnt = fila.filter((v) => v !== '').length;
      return cnt > 0 ? sum / cnt : 0;
    });
    const g = p.reduce((a, b) => a + b, 0) / p.length;
    setPromedios({ porAlumno: p, general: g });
  };

  const reiniciar = () => {
    setAlumnos(Array.from({ length: TOTAL_ALUMNOS }, () => Array(CALIF_POR_AL).fill('')));
    setIAlumno(0);
    setICal(0);
    setPromedios(null);
    setError(null);
  };

  const terminado = iAlumno >= TOTAL_ALUMNOS;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.titulo}>Calificaciones de 5 alumnos (3 cada uno)</Text>

        {!terminado && (
          <View style={styles.seccion}>
            <Text style={styles.subtitulo}>
              Alumno {iAlumno + 1} - Nota {iCal + 1} de {CALIF_POR_AL}
            </Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={alumnos[iAlumno][iCal]}
              onChangeText={(v) => {
                const nuevos = alumnos.map((f, idx) =>
                  idx === iAlumno ? f.map((val, j) => (j === iCal ? v : val)) : f
                );
                setAlumnos(nuevos);
              }}
              placeholder="Ingresa una nota"
            />
            {error && <Text style={styles.error}>{error}</Text>}
            <View style={styles.botonRow}>
              <Button title="Ingresar" onPress={ingresar} />
              <View style={styles.spacer} />
              <Button title="Reiniciar" onPress={reiniciar} color="#888" />
            </View>
          </View>
        )}

        {terminado && (
          <View style={styles.seccion}>
            <Text style={styles.titulo}>Promedios</Text>
            {promedios && (
              <>
                {promedios.porAlumno.map((p, idx) => (
                  <Text key={idx}>Alumno {idx + 1}: {p.toFixed(2)}</Text>
                ))}
                <Text style={styles.total}>Promedio general: {promedios.general.toFixed(2)}</Text>
              </>
            )}
            <Button title="Reiniciar" onPress={reiniciar} color="#444" />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20, paddingTop: 40 },
  titulo: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  subtitulo: { fontSize: 16, marginBottom: 8 },
  seccion: { marginTop: 12 },
  input: { borderWidth: 1, borderColor: '#bbb', borderRadius: 6, paddingHorizontal: 10, height: 40, width: '60%' },
  botonRow: { flexDirection: 'row', alignItems: 'center', marginTop: 12 },
  spacer: { width: 10 },
  error: { color: 'red', marginTop: 6 },
  total: { fontWeight: 'bold', marginTop: 6 }
});