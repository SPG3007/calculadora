import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function App() {
  const [input, setInput] = useState('');

  const handlePress = (value) => {
    if (value === 'C') {
      setInput('');
    } else if (value === '=') {
      try {
        setInput(eval(input).toString());
      } catch (e) {
        setInput('Error');
      }
    } else {
      setInput(input + value);
    }
  };

  const buttons = [
    ['7', '8', '9', '/'],
    ['4', '5', '6', '*'],
    ['1', '2', '3', '-'],
    ['0', '.', '=', '+'],
    ['C']
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calculadora Móvil</Text>
      <View style={styles.display}>
        <Text style={styles.displayText}>{input || '0'}</Text>
      </View>

      <View style={styles.buttonsContainer}>
        {buttons.map((row, i) => (
          <View key={i} style={styles.row}>
            {row.map((b) => (
              <TouchableOpacity
                key={b}
                style={[
                  styles.button,
                  b === 'C' && styles.clearButton,
                  b === '=' && styles.equalsButton,
                ]}
                onPress={() => handlePress(b)}
              >
                <Text style={styles.buttonText}>{b}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    color: '#43a047',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  display: {
    backgroundColor: '#1f1f1f',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
  },
  displayText: {
    color: '#fff',
    fontSize: 40,
    textAlign: 'right',
  },
  buttonsContainer: {
    flexDirection: 'column',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#333',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 5,
    height: 70,
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 28,
  },
  clearButton: {
    backgroundColor: '#e53935',
  },
  equalsButton: {
    backgroundColor: '#43a047',
  },
});
