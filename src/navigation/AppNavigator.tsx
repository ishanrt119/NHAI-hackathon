import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { HomeScreen } from '../screens/HomeScreen';
import { EnrollmentScreen } from '../screens/EnrollmentScreen';
import { AuthenticationScreen } from '../screens/AuthenticationScreen';
import { PerformanceScreen } from '../screens/PerformanceScreen';

const Stack = createNativeStackNavigator();

export const AppNavigator = () => (
  <NavigationContainer>
    <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: '#0f172a' }, headerTintColor: '#fff', contentStyle: { backgroundColor: '#0f172a' }}}>
      <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Enrollment" component={EnrollmentScreen} options={{ title: 'Enroll', headerTransparent: true }} />
      <Stack.Screen name="Authentication" component={AuthenticationScreen} options={{ title: 'Verify', headerTransparent: true }} />
      <Stack.Screen name="Performance" component={PerformanceScreen} options={{ headerShown: false }} />
    </Stack.Navigator>
  </NavigationContainer>
);
