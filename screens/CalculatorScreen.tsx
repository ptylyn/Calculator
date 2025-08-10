import React, { useState } from 'react';
import { SafeAreaView, View, Text, Switch, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import { evaluate } from 'mathjs';
import { useTheme } from '../contexts/ThemeContext';
import { useHistory } from '../contexts/HistoryContext';
import CalcButton from '../components/CalcButton';

function CalculatorScreen({ navigation }: any) {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('');
  const { theme, themeName, setThemeName } = useTheme();
  const { addHistory } = useHistory();

  const handlePress = (value: string) => {
    if (value === 'C') {
      setExpression('');
      setResult('');
    } else if (value === 'DEL') {
      setExpression(prev => prev.slice(0, -1));
    } else if (value === '=') {
      try {
        let exp = expression;
  
        exp = exp.replace(/√/g, 'sqrt(');
  
        const openSqrt = (exp.match(/sqrt\(/g) || []).length;
        const closeParen = (exp.match(/\)/g) || []).length;
        const missingParens = openSqrt - closeParen;
        if (missingParens > 0) {
          exp += ')'.repeat(missingParens);
        }
  
        exp = exp.replace(/(\d+(\.\d+)?)%/g, '($1*0.01)');
  
        const computed = evaluate(exp);
        const full = `${expression} = ${computed}`;
        setResult(computed.toString());
        addHistory(full);
      } catch {
        setResult('Error');
      }
    } else if (value === '%') {
      setExpression(prev => prev + '%');
    } else if (value === '^') {
      setExpression(prev => prev + '^');
    } else if (value === '√') {
      setExpression(prev => prev + '√'); 
    } else {
      setExpression(prev => prev + value);
    }
  };
  

  const buttons = [
    ['C', 'DEL', '%', '/'],
    ['7', '8', '9', '*'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['^', '0', '.', '√'],
    ['='],
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>      
      <View style={styles.switchContainer}>
        <Entypo name="light-up" size={24} color={theme.icon} />
        <Switch value={themeName === 'dark'} onValueChange={() => setThemeName(themeName === 'dark' ? 'light' : 'dark')} />
        <Entypo name="moon" size={24} color={theme.icon} />
      </View>

      <TouchableOpacity
        style={{ position: 'absolute', top: 20, left: 20, zIndex: 10 }}
        onPress={() => navigation.navigate('History')} 
      >
        <Entypo name="clock" size={28} color={theme.icon} />
      </TouchableOpacity>

      <View style={styles.displayContainer}>
        <ScrollView horizontal contentContainerStyle={{ flexGrow: 1 }}>
          <Text style={[styles.expression, { color: theme.text }]} numberOfLines={1} ellipsizeMode="head">{expression || '0'}</Text>
        </ScrollView>
        <ScrollView horizontal contentContainerStyle={{ flexGrow: 1 }}>
          <Text style={[styles.result, { color: theme.text }]} numberOfLines={1} ellipsizeMode="head">{result}</Text>
        </ScrollView>
      </View>

      <View style={styles.buttonGrid}>
        {buttons.map((row, rowIndex) => (
          <View style={styles.row} key={rowIndex}>
            {row.map((btn, btnIndex) => (
              <CalcButton
                key={btnIndex}
                label={btn}
                onPress={() => handlePress(btn)}
                backgroundColor={theme.button}
                textColor={theme.text}
                style={{ flex: 1, marginHorizontal: 5, paddingVertical: 12, borderRadius: 10 }}
                textStyle={{ fontSize: 20 }}
              />
            ))}
          </View>
        ))}
      </View>

      <View style={styles.themeSwitcher}>
        {(['blue', 'green', 'orange'] as const).map((thm) => (
          <TouchableOpacity
            key={thm}
            style={[styles.themeButton, { backgroundColor: themeName === thm ? theme.button : '#ccc' }]}
            onPress={() => setThemeName(thm)}
          >
            <Text style={{ color: theme.text }}>{thm.toUpperCase()}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 10,
      justifyContent: 'flex-end',
    },
    switchContainer: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
      alignItems: 'center',
      position: 'absolute',
      top: 20,
      right: 20,
    },
    displayContainer: {
      marginBottom: 10,
      alignItems: 'flex-end',
      minHeight: 100,
    },
    expression: {
      fontSize: 28,
      fontWeight: 'bold',
      marginBottom: 5,
      textAlign: 'right',
      width: '100%',
    },
    result: {
      fontSize: 36,
      fontWeight: 'bold',
      textAlign: 'right',
      width: '100%',
    },
    buttonGrid: {
      marginTop: 10,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 8,
    },
    themeSwitcher: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      marginTop: 10,
      paddingVertical: 5,
    },
    themeButton: {
      padding: 10,
      borderRadius: 8,
      marginHorizontal: 5,
      alignItems: 'center',  
      justifyContent: 'center', 
    },
    soundSwitchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      position: 'absolute',
      top: 70,
      right: 20,
    },
  });  

export default CalculatorScreen;
