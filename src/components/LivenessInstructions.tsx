import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { FadeInUp, FadeOutUp } from 'react-native-reanimated';
import { Fingerprint } from 'lucide-react-native';

export const LivenessInstructions: React.FC<{instruction: string; isSuccess: boolean}> = ({ instruction, isSuccess }) => {
  if (!instruction) return null;
  
  return (
    <Animated.View 
      entering={FadeInUp.springify().damping(15)} 
      exiting={FadeOutUp} 
      style={[styles.container, isSuccess && styles.successContainer]}
    >
      <Fingerprint color={isSuccess ? '#10b981' : '#3b82f6'} size={24} style={styles.icon} />
      <View style={styles.textContainer}>
        <Text style={styles.headerText}>{isSuccess ? 'VERIFICATION COMPLETE' : 'SECURITY PROTOCOL'}</Text>
        <Text style={[styles.instructionText, isSuccess && styles.successText]}>{instruction}</Text>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: { 
    position: 'absolute', 
    top: 60, 
    alignSelf: 'center', 
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(15, 23, 42, 0.85)', 
    paddingVertical: 14, 
    paddingHorizontal: 20,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.4)',
    shadowColor: '#3b82f6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  successContainer: { 
    backgroundColor: 'rgba(6, 78, 59, 0.9)',
    borderColor: 'rgba(16, 185, 129, 0.6)',
    shadowColor: '#10b981',
  },
  icon: {
    marginRight: 12,
  },
  textContainer: {
    justifyContent: 'center',
  },
  headerText: {
    color: '#94a3b8',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginBottom: 2,
  },
  instructionText: { 
    color: '#e2e8f0', 
    fontSize: 18, 
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  successText: {
    color: '#34d399',
  }
});
