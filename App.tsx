/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, Text, useColorScheme, View } from 'react-native';
import Config from 'react-native-config';

export const API_URL = Config.API_URL;

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  console.log('🌐 API_URL =', API_URL);
  return (
    <View style={styles.container}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <NewAppScreen templateFileName="App.tsx" />
      <Text>{API_URL}</Text>
      <Text>{'XXXXX'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent:'center'
  },
});

export default App;
