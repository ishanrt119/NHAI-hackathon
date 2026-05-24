import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { HomeScreen } from '../screens/HomeScreen';
import { EnrollmentScreen } from '../screens/EnrollmentScreen';
import { AuthenticationScreen } from '../screens/AuthenticationScreen';

const Stack = createNativeStackNavigator();

export const AppNavigator = () => (
  <NavigationContainer>
    <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: '#121212' }, headerTintColor: '#fff', contentStyle: { backgroundColor: '#121212' }}}>
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'SecureFaceAuth' }} />
      <Stack.Screen name="Enrollment" component={EnrollmentScreen} options={{ title: 'Enroll' }} />
      <Stack.Screen name="Authentication" component={AuthenticationScreen} options={{ title: 'Verify', headerTransparent: true }} />
    </Stack.Navigator>
  </NavigationContainer>
);
