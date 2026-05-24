import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>SecureFaceAuth</Text>
      <Text style={styles.subtitle}>Offline Identity Verification</Text>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Enrollment')}>
        <Text style={styles.btnText}>Enroll New Face</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.button, styles.authBtn]} onPress={() => navigation.navigate('Authentication')}>
        <Text style={styles.btnText}>Authenticate</Text>
      </TouchableOpacity>
    </View>
  );
};
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', justifyContent: 'center', padding: 24 },
  title: { fontSize: 32, fontWeight: 'bold', color: 'white', textAlign: 'center', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#aaa', textAlign: 'center', marginBottom: 48 },
  button: { backgroundColor: '#3b82f6', padding: 16, borderRadius: 12, marginBottom: 16 },
  authBtn: { backgroundColor: '#10b981' },
  btnText: { color: 'white', fontSize: 18, textAlign: 'center', fontWeight: 'bold' }
});
