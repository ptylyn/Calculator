import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import CalculatorScreen from './screens/CalculatorScreen';
import { ThemeProvider } from './contexts/ThemeContext';
import { HistoryProvider } from './contexts/HistoryContext';
import HistoryScreen from './screens/HistoryScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <ThemeProvider>
      <HistoryProvider>
        <NavigationContainer>
          <Stack.Navigator initialRouteName="Calculator" screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Calculator" component={CalculatorScreen} />
            <Stack.Screen name="History" component={HistoryScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </HistoryProvider>
    </ThemeProvider>
  );
}
