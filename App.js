
import { useState } from 'react';
import { StyleSheet, Text, TextInput, View, Button } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function App() {

  // Store user input
  const [hours, setHours] = useState('');
  const [rate, setRate] = useState('');
  const [taxRate, setTaxRate] = useState('');

  // Store calculated results
  const [regularPay, setRegularPay] = useState(0);
  const [overtimePay, setOvertimePay] = useState(0);
  const [totalPay, setTotalPay] = useState(0);
  const [tax, setTax] = useState(0);
  const [error, setError] = useState('');

  // Calculate payroll
  const calculatePay = () => {

    // Convert input strings to numbers
    const h = Number(hours);
    const r = Number(rate);
    const t = Number(taxRate);

    // Validate input
    if (
      hours.trim() === '' ||
      rate.trim() === '' ||
      taxRate.trim() === '' ||
      !Number.isFinite(h) ||
      !Number.isFinite(r) ||
      !Number.isFinite(t) ||
      h < 0 ||
      r < 0 ||
      t < 0 ||
      t > 1
    ) {
      setError('Please enter valid hours, rate, and tax rate (0 to 1)');

      // Clear previous results
      setRegularPay(0);
      setOvertimePay(0);
      setTotalPay(0);
      setTax(0);

      return;
    }

    // Clear previous error
    setError('');

    // Declare payroll variables
    let regular = 0;
    let overtime = 0;

    // Calculate regular pay and overtime
    if (h <= 40) {
      regular = h * r;
      overtime = 0;
    } else {
      regular = 40 * r;
      overtime = (h - 40) * r * 1.5;
    }

    // Calculate total pay
    const total = regular + overtime;

    // Calculate tax according to assignment formula
    const calculatedTax = regular * t;

    // Update React state
    setRegularPay(regular);
    setOvertimePay(overtime);
    setTotalPay(total);
    setTax(calculatedTax);
  };

  return (
    <View style={styles.container}>

      {/* Screen Title */}
      <Text style={styles.title}>Payroll Calculator</Text>

      {/* Hours Worked Input */}
      <TextInput
        style={styles.input}
        placeholder="Hours Worked"
        keyboardType="numeric"
        value={hours}
        onChangeText={setHours}
      />

      {/* Hourly Rate Input */}
      <TextInput
        style={styles.input}
        placeholder="Hourly Rate ($)"
        keyboardType="numeric"
        value={rate}
        onChangeText={setRate}
      />

      {/* Tax Rate Input */}
      <TextInput
        style={styles.input}
        placeholder="Tax Rate (e.g., 0.20)"
        keyboardType="numeric"
        value={taxRate}
        onChangeText={setTaxRate}
      />

      {/* Calculate Button */}
      <Button
        title="Calculate"
        onPress={calculatePay}
      />

      {/* Payroll Results */}
      <View style={styles.resultsContainer}>

        <Text style={styles.resultText}>
          Regular Pay: ${regularPay.toFixed(2)}
        </Text>

        <Text style={styles.resultText}>
          Overtime Pay: ${overtimePay.toFixed(2)}
        </Text>

        <Text style={styles.totalText}>
          Total Pay: ${totalPay.toFixed(2)}
        </Text>

        <Text style={styles.resultText}>
          Tax: ${tax.toFixed(2)}
        </Text>

      </View>

      {/* Validation Error */}
      {error !== '' && (
        <Text style={styles.errorText}>{error}</Text>
      )}

      <StatusBar style="auto" />

    </View>
  );
}

// Application styles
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

  resultsContainer: {
    marginTop: 30,
  },

  resultText: {
    fontSize: 18,
    marginBottom: 14,
    color: '#333',
  },

  totalText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 14,
    color: '#333',
  },

  errorText: {
    color: 'red',
    marginTop: 16,
    fontSize: 14,
  },

});
