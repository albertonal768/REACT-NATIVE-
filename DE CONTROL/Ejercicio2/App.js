import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';

export default function App() {
  const [tarifa, setTarifa] = useState('50');
  const [horasDia, setHorasDia] = useState('8');
  const [diasQuincena, setDiasQuincena] = useState('10');
  const [compensacionPct, setCompensacionPct] = useState('2');
  const [imssPct, setImssPct] = useState('1.5');
  const [isptPct, setIsptPct] = useState('1.2');
  const [result, setResult] = useState(null);

  const calcular = () => {
    const tarifaNum = Number(tarifa);
    const horasDiaNum = Number(horasDia);
    const diasNum = Number(diasQuincena);
    const compPct = Number(compensacionPct);
    const imss = Number(imssPct);
    const ispt = Number(isptPct);

    if ([tarifaNum, horasDiaNum, diasNum, compPct, imss, ispt].some(n => Number.isNaN(n))) {
      setResult({ error: 'Valida que todos los valores sean números.' });
      return;
    }

    const horasQuincena = horasDiaNum * diasNum;
    const salarioBruto = horasQuincena * tarifaNum;
    const compensacion = (compPct / 100) * salarioBruto;
    const descuentos = (imss / 100) * salarioBruto + (ispt / 100) * salarioBruto;
    const salarioNeto = salarioBruto + compensacion - descuentos;

    setResult({
      salarioBruto,
      compensacion,
      descuentos,
      salarioNeto
    });
  };

  const limpiar = () => {
    setResult(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.titulo}>Cálculo de salario neto</Text>

        <View style={styles.field}>
          <Text style={styles.label}>Tarifa por hora (pesos):</Text>
          <TextInput style={styles.input} keyboardType="numeric" value={tarifa} onChangeText={setTarifa} />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Horas por día:</Text>
          <TextInput style={styles.input} keyboardType="numeric" value={horasDia} onChangeText={setHorasDia} />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Días de quincena:</Text>
          <TextInput style={styles.input} keyboardType="numeric" value={diasQuincena} onChangeText={setDiasQuincena} />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}> Compensación (%):</Text>
          <TextInput style={styles.input} keyboardType="numeric" value={compensacionPct} onChangeText={setCompensacionPct} />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>IMSS (%):</Text>
          <TextInput style={styles.input} keyboardType="numeric" value={imssPct} onChangeText={setImssPct} />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>ISPT (%):</Text>
          <TextInput style={styles.input} keyboardType="numeric" value={isptPct} onChangeText={setIsptPct} />
        </View>

        <View style={styles.botonRow}>
          <Button title="Calcular" onPress={calcular} />
          <View style={styles.spacer} />
          <Button title="Limpiar" onPress={limpiar} color="#888" />
        </View>

        {result && (
          <View style={styles.resultado}>
            {result.error ? (
              <Text style={styles.error}>{result.error}</Text>
            ) : (
              <>
                <Text>Salario Bruto: {result.salarioBruto.toFixed(2)}</Text>
                <Text>Compensación (2%): {result.compensacion.toFixed(2)}</Text>
                <Text>Descuentos (IMSS + ISPT): {result.descuentos.toFixed(2)}</Text>
                <Text>Salario Neto: {result.salarioNeto.toFixed(2)}</Text>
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
  content: { padding: 20, paddingTop: 40 },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  field: { marginBottom: 12 },
  label: { fontSize: 16, marginBottom: 6 },
  input: { borderWidth: 1, borderColor: '#bbb', borderRadius: 6, paddingHorizontal: 10, height: 40 },
  botonRow: { flexDirection: 'row', alignItems: 'center', marginTop: 14 },
  spacer: { width: 10 },
  resultado: { marginTop: 20, padding: 6, borderRadius: 6, backgroundColor: '#f0f0f0' },
  error: { color: 'red', fontWeight: 'bold' }
});