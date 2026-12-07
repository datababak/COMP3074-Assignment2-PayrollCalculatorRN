
import 'react-native-gesture-handler';

import { useState } from 'react';
import { StyleSheet, Text, TextInput, View, Button } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';

import AboutScreen from './AboutScreen';

// Create the drawer navigator
const Drawer = createDrawerNavigator();

// Main Payroll Calculator screen
function MainScreen() {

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

    // Clear previous error message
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

    // Calculate tax according to the assignment formula
    const calculatedTax = regular * t;

    // Update React state
    setRegularPay(regular);
    setOvertimePay(overtime);
    setTotalPay(total);
    setTax(calculatedTax);
  };

  return (
    <View style={styles.container}>

      {/* Screen title */}
      <Text style={styles.title}>Payroll Calculator</Text>

      {/* Hours worked */}
      <TextInput
        style={styles.input}
        placeholder="Hours Worked"
        keyboardType="numeric"
        value={hours}
        onChangeText={setHours}
      />

      {/* Hourly rate */}
      <TextInput
        style={styles.input}
        placeholder="Hourly Rate ($)"
        keyboardType="numeric"
        value={rate}
        onChangeText={setRate}
      />

      {/* Tax rate */}
      <TextInput
        style={styles.input}
        placeholder="Tax Rate (e.g., 0.20)"
        keyboardType="numeric"
        value={taxRate}
        onChangeText={setTaxRate}
      />

      {/* Calculate button */}
      <Button
        title="Calculate"
        onPress={calculatePay}
      />

      {/* Payroll results */}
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

      {/* Validation error */}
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
    paddingTop: 24,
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

// Main application with drawer navigation
export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>

        <Drawer.Navigator initialRouteName="Main">

          <Drawer.Screen
            name="Main"
            component={MainScreen}
            options={{
              title: 'Payroll Calculator',
              drawerLabel: 'Main',
            }}
          />

          <Drawer.Screen
            name="About"
            component={AboutScreen}
            options={{
              title: 'About',
              drawerLabel: 'About',
            }}
          />

        </Drawer.Navigator>

      </NavigationContainer>
    </GestureHandlerRootView>
  );
}
