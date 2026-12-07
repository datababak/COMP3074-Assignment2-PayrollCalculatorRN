
import { StyleSheet, Text, View } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>

      <Text style={styles.label}>Full Name:</Text>
      <Text style={styles.value}>Babak Mokri</Text>

      <Text style={styles.label}>Student ID:</Text>
      <Text style={styles.value}>101092172</Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },

  label: {
    fontSize: 18,
    color: '#666',
    marginTop: 24,
  },

  value: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 8,
  },
});
