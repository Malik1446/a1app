import React from 'react';
import { View, Text, StatusBar, StyleSheet, TouchableOpacity, Alert } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <Text style={styles.title}>تطبيق منافس</Text>
      <Text style={styles.subtitle}>مرحبا بك في النسخة التجريبية!</Text>
      <TouchableOpacity style={styles.button} onPress={() => Alert.alert('تم النقر على زر التجربة!')}>
        <Text style={styles.buttonText}>جرب الآن</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#3366cc',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 32,
    color: '#444',
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#ffcc00',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 14,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 3,
    marginTop: 20,
  },
  buttonText: {
    color: '#222',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 1,
  },
});
