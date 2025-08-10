import React from 'react';
import { SafeAreaView, View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { useHistory } from '../contexts/HistoryContext';
import { useTheme } from '../contexts/ThemeContext'; 
import Entypo from 'react-native-vector-icons/Entypo';

const HistoryScreen = ({ navigation }: any) => {
  const { history, clearHistory } = useHistory(); 
  const { theme, themeName } = useTheme(); 

  const handleClearHistory = () => {
    Alert.alert(
      'Clear History',
      'Are you sure you want to clear the history?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Yes',
          onPress: () => clearHistory(), 
        },
      ],
      { cancelable: false }
    );
  };

  const renderItem = ({ item }: any) => (
    <View style={[styles.historyItem, { backgroundColor: theme.card }]}>
      <Text style={[styles.historyText, { color: theme.text }]}>{item}</Text>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={[styles.backButton, { color: theme.icon }]}>Back</Text>
        </TouchableOpacity>
        <Text style={[styles.headerText, { color: theme.text }]}>History</Text>
        <TouchableOpacity onPress={handleClearHistory}>
          <Entypo name="trash" size={28} color={theme.icon} />
        </TouchableOpacity>
      </View>
      
      <FlatList
        data={history}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={styles.listContainer}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  backButton: {
    fontSize: 18,
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  listContainer: {
    paddingBottom: 20,
  },
  historyItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  historyText: {
    fontSize: 18,
  },
});

export default HistoryScreen;
