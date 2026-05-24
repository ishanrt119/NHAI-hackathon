import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ScanFace, Fingerprint, Shield, Activity } from 'lucide-react-native';

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <View style={styles.container}>
        
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.iconCircle}>
            <Shield color="#10b981" size={48} strokeWidth={1.5} />
          </View>
          <Text style={styles.title}>NHAI SECURE FACE</Text>
          <Text style={styles.subtitle}>Edge AI Biometric Terminal</Text>
          <View style={styles.badge}>
            <View style={styles.badgeDot} />
            <Text style={styles.badgeText}>OFFLINE MODE ACTIVE</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actions}>
          <TouchableOpacity 
            style={styles.card} 
            activeOpacity={0.8}
            onPress={() => navigation.navigate('Authentication')}
          >
            <View style={[styles.cardIconBox, { backgroundColor: 'rgba(16, 185, 129, 0.1)' }]}>
              <Fingerprint color="#10b981" size={32} />
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>Verify Identity</Text>
              <Text style={styles.cardDesc}>Run AI Liveness & Matching</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.card} 
            activeOpacity={0.8}
            onPress={() => navigation.navigate('Enrollment')}
          >
            <View style={[styles.cardIconBox, { backgroundColor: 'rgba(59, 130, 246, 0.1)' }]}>
              <ScanFace color="#3b82f6" size={32} />
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>Enroll Personnel</Text>
              <Text style={styles.cardDesc}>Capture secure 3D embedding</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.card} 
            activeOpacity={0.8}
            onPress={() => navigation.navigate('Performance')}
          >
            <View style={[styles.cardIconBox, { backgroundColor: 'rgba(168, 85, 247, 0.1)' }]}>
              <Activity color="#a855f7" size={32} />
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>System Diagnostics</Text>
              <Text style={styles.cardDesc}>View edge-AI performance</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <Text style={styles.footerText}>SECURE OFFLINE VAULT v7.0.0</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#0f172a' },
  container: { flex: 1, padding: 24, justifyContent: 'space-between' },
  header: { alignItems: 'center', marginTop: 40 },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: 'rgba(16, 185, 129, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: { fontSize: 28, fontWeight: '900', color: '#f8fafc', letterSpacing: 1.5, marginBottom: 8 },
  subtitle: { fontSize: 14, color: '#94a3b8', letterSpacing: 0.5, marginBottom: 24, fontWeight: '500' },
  badge: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(16, 185, 129, 0.1)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  badgeDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#10b981', marginRight: 8 },
  badgeText: { color: '#10b981', fontSize: 10, fontWeight: 'bold', letterSpacing: 0.5 },
  actions: { flex: 1, justifyContent: 'center', gap: 16 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(30, 41, 59, 0.5)',
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  cardIconBox: { width: 64, height: 64, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  cardContent: { flex: 1 },
  cardTitle: { color: '#f8fafc', fontSize: 18, fontWeight: '700', marginBottom: 4 },
  cardDesc: { color: '#94a3b8', fontSize: 13, fontWeight: '500' },
  footerText: { color: '#475569', fontSize: 10, textAlign: 'center', fontWeight: 'bold', letterSpacing: 1, marginBottom: 10 },
});
