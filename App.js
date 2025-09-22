import React from 'react';
import { SafeAreaView, StatusBar, StyleSheet, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import CarListScreen from './src/screens/CarListScreen';

const Stack = createStackNavigator();

// Web-specific styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  webContainer: {
    flex: 1,
    maxWidth: 1200,
    width: '100%',
    marginHorizontal: 'auto',
    backgroundColor: '#f8f8f8',
  },
});

const App = () => {
  const isWeb = Platform.OS === 'web';
  
  return (
    <NavigationContainer>
      <SafeAreaView style={[styles.container, isWeb && styles.webContainer]}>
        <StatusBar barStyle="dark-content" backgroundColor="#fff" />
        <Stack.Navigator
          screenOptions={{
            headerStyle: {
              backgroundColor: isWeb ? '#f8f8f8' : '#fff',
              elevation: 0,
              shadowOpacity: 0,
              borderBottomWidth: 0,
            },
            headerTitleStyle: {
              fontWeight: 'bold',
              fontSize: 24,
              color: '#333',
            },
            headerTitleAlign: 'center',
          }}
        >
          <Stack.Screen 
            name="LuxuryCars" 
            component={CarListScreen} 
            options={{
              title: 'Luxury Cars',
            }}
          />
        </Stack.Navigator>
      </SafeAreaView>
    </NavigationContainer>
  );
};

export default App;
