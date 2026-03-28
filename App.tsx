import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import RootStack from './src/navigation/RootStack';

function App() {
  return (
    <SafeAreaProvider style={styles.container}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <NavigationContainer>
          <RootStack />
        </NavigationContainer>
      </KeyboardAvoidingView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    fontFamily: 'Poppins-Thin',
  },
});

export default App;
