import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  const valores = [];
  for (let i = 10; i <= 100; i += 10) {
    valores.push(i);
  }

  return (
    <View style={styles.container}>
      {valores.map((n) => (
        <Text key={n} style={styles.text}>{n}</Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 20,
    margin: 4,
  },
});