import React, { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View, Alert, FlatList } from 'react-native';

export default function App() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);

  const calculate = (operator) => {
  const n1 = parseFloat(num1);
  const n2 = parseFloat(num2);

  if (isNaN(n1) || isNaN(n2)) {
    console.log('Error: unknown operation');
    Alert.alert('Oops!', 'Please enter two numbers.');
    setResult(null);
    return;
  }

  let resultValue = null;

  switch(operator) {
  case '+':
    resultValue = n1 + n2;
    setHistory([...history, { key: `${num1} + ${num2} = ${resultValue}` }]);
    break;
  case '-':
    resultValue = n1 - n2;
    setHistory([...history, { key: `${num1} - ${num2} = ${resultValue}` }]);
    break;
  default:
    setResult('Error: unknown operation');
    return;
}
  setResult(resultValue);
};

  return (
    <View style={styles.container}>
      <Text>Result: {result}</Text>
      <TextInput style={styles.textInput}
        keyboardType='number-pad'
        value={num1}
        onChangeText={setNum1}
        placeholder="first number"
        />
      <TextInput style={styles.textInput}
        keyboardType='number-pad'
        value={num2}
        onChangeText={setNum2}
        placeholder="second number"
        />
        <View style={styles.buttonRow}>
        <View style={styles.buttonWrapper}>
          <Button title="+" onPress={() => calculate('+')} />
        </View>
        <View style={styles.buttonWrapper}>
          <Button title="-" onPress={() => calculate('-')} />
        </View>
        </View>
    
      <View style={styles.historyList}>
        <Text style={{ marginTop: 20, fontWeight: 'bold' }}>History</Text>
          <FlatList 
            data={history} 
            renderItem={({item}) => <Text>{item.key}</Text>}
            keyExtractor={(item, index) => index.toString()}
          />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textInput: {
    borderWidth: 1,
    width: '50%',
    borderColor: 'grey',
    padding: 5,
    margin: 5,
  },
  buttonRow: {
    flexDirection: 'row',
    width: '50%',
    justifyContent: 'space-between',
    margin: 5,
  },
  buttonWrapper: {
    flex: 1,
    marginHorizontal: 5,
  },
  historyList: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 30,
    width: '80%',
    maxHeight: 150,
  }
});
