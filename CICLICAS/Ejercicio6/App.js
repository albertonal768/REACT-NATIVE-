import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  const pares = [];
  for (let i = 2; i <= 15; i++) {
    if (i % 2 === 0) pares.push(i);
  }

  return (
    <View style={styles.container}>
      {pares.map((n) => (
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