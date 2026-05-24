import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { Camera, useCameraDevice, useCameraPermission } from 'react-native-vision-camera';
import LocalDatabaseService from '../services/LocalDatabaseService';
import FaceEmbeddingService from '../services/FaceEmbeddingService';
import { useNavigation } from '@react-navigation/native';

export const EnrollmentScreen: React.FC = () => {
  const { hasPermission, requestPermission } = useCameraPermission();
  const device = useCameraDevice('front');
  const navigation = useNavigation();
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (!hasPermission) requestPermission();
    FaceEmbeddingService.initialize();
  }, [hasPermission]);

  const handleCapture = async () => {
    setIsProcessing(true);
    try {
      await new Promise(res => setTimeout(() => res(null), 800));
      const mockEmbedding = Array.from({length: 192}, () => Math.random() * 2 - 1);
      LocalDatabaseService.saveUser({
        id: Math.random().toString(36).substr(2, 9),
        name: `User_${Math.floor(Math.random() * 1000)}`,
        embedding: mockEmbedding,
        enrolledAt: Date.now()
      });
      Alert.alert('Success', 'Face Enrolled!', [{ text: 'OK', onPress: () => navigation.goBack() }]);
    } catch (e) {
      Alert.alert('Error', 'Failed to enroll');
    } finally { setIsProcessing(false); }
  };

  if (!hasPermission) return <Text style={styles.txt}>No Camera Permission</Text>;
  if (!device) return <Text style={styles.txt}>No Camera Device</Text>;

  return (
    <View style={styles.container}>
      <Camera style={StyleSheet.absoluteFill} device={device} isActive={!isProcessing} photo={true} />
      {isProcessing ? (
        <View style={styles.overlay}><ActivityIndicator size="large" color="#0f0" /></View>
      ) : (
        <View style={styles.captureContainer}>
          <Text style={styles.inst}>Tap to enroll</Text>
          <View onTouchEnd={handleCapture} style={styles.capBtn} />
        </View>
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'black' }, txt: { color: 'white', marginTop: 50, textAlign: 'center' },
  overlay: { position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center' },
  captureContainer: { position: 'absolute', bottom: 50, width: '100%', alignItems: 'center' },
  inst: { color: 'white', marginBottom: 20 }, capBtn: { width: 70, height: 70, borderRadius: 35, backgroundColor: 'white', borderWidth: 5, borderColor: '#10b981' }
});
