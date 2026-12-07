
import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function App() {

  // Store user input
  const [hours, setHours] = useState('');
  const [rate, setRate] = useState('');
  const [taxRate, setTaxRate] = useState('');

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Payroll Calculator</Text>

      {/* Hours Worked */}
      <TextInput
        style={styles.input}
        placeholder="Hours Worked"
        keyboardType="numeric"
        value={hours}
        onChangeText={setHours}
      />

      {/* Hourly Rate */}
      <TextInput
        style={styles.input}
        placeholder="Hourly Rate ($)"
        keyboardType="numeric"
        value={rate}
        onChangeText={setRate}
      />

      {/* Tax Rate */}
      <TextInput
        style={styles.input}
        placeholder="Tax Rate (e.g., 0.20)"
        keyboardType="numeric"
        value={taxRate}
        onChangeText={setTaxRate}
      />

      <StatusBar style="auto" />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 24,
    paddingTop: 70,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
  },

  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    fontSize: 16,
  },
});
