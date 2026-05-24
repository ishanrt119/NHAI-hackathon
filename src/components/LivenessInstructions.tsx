import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';

export const LivenessInstructions: React.FC<{instruction: string; isSuccess: boolean}> = ({ instruction, isSuccess }) => {
  if (!instruction) return null;
  return (
    <Animated.View entering={FadeIn} exiting={FadeOut} style={[styles.container, isSuccess && styles.success]}>
      <Text style={styles.text}>{instruction}</Text>
    </Animated.View>
  );
};
const styles = StyleSheet.create({
  container: { position: 'absolute', top: 60, alignSelf: 'center', backgroundColor: 'rgba(0,0,0,0.7)', padding: 12, borderRadius: 30 },
  success: { backgroundColor: 'rgba(0,255,0,0.8)' },
  text: { color: 'white', fontSize: 18, fontWeight: 'bold' }
});
