import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';

export default function App() {
  const TOTAL_CALIFICACIONES = 10;
  const MIN = 6;
  const MAX = 10;

  const [entrada, setEntrada] = useState('');
  const [calificaciones, setCalificaciones] = useState([]);
  const [indice, setIndice] = useState(0);
  const [mensaje, setMensaje] = useState(null);

  const ingresar = () => {
    const valor = Number(entrada);
    if (Number.isNaN(valor)) {
      setMensaje('Dame un número válido');
      return;
    }
    if (valor < MIN || valor > MAX) {
      setMensaje(`La calificación debe estar entre ${MIN} y ${MAX}. Inténtalo de nuevo.`);
      setEntrada('');
      return;
    }

    // ciclo para añadir la calificación
    const nuevos = [];
    for (let i = 0; i < calificaciones.length; i++) {
      nuevos.push(calificaciones[i]);
    }
    nuevos.push(valor);

    setCalificaciones(nuevos);
    setEntrada('');
    setMensaje(null);
    setIndice(indice + 1);
  };

  const reiniciar = () => {
    setEntrada('');
    setCalificaciones([]);
    setIndice(0);
    setMensaje(null);
  };

  const terminado = calificaciones.length >= TOTAL_CALIFICACIONES;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.titulo}>Lectura de 10 calificaciones (6 a 10, con ciclo)</Text>

        {!terminado && (
          <View style={styles.seccion}>
            <Text style={styles.subtitulo}>
              Calificación {indice + 1} de {TOTAL_CALIFICACIONES}
            </Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={entrada}
              onChangeText={setEntrada}
              placeholder={`Ingresa entre ${MIN} y ${MAX}`}
            />
            <Button title="Ingresar" onPress={ingresar} />
            {mensaje && <Text style={styles.mensaje}>{mensaje}</Text>}
          </View>
        )}

        {terminado && (
          <View style={styles.seccion}>
            <Text style={styles.titulo}>Calificaciones ingresadas</Text>
            {calificaciones.map((c, idx) => (
              <Text key={idx}>Calificación {idx + 1}: {c}</Text>
            ))}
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
  mensaje: { color: 'red', marginTop: 6 },
});