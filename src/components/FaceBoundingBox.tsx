import React from 'react';
import { StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle, withSpring, withTiming } from 'react-native-reanimated';

export const FaceBoundingBox: React.FC<{x: number; y: number; width: number; height: number; isValid: boolean}> = ({ x, y, width, height, isValid }) => {
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: withSpring(x) }, { translateY: withSpring(y) }],
    width: withSpring(width),
    height: withSpring(height),
    borderColor: withTiming(isValid ? '#00FF00' : '#FF0000', { duration: 300 }),
  }));
  return <Animated.View style={[styles.box, animatedStyle]} />;
};
const styles = StyleSheet.create({ box: { position: 'absolute', borderWidth: 3, borderRadius: 12, backgroundColor: 'rgba(0, 255, 0, 0.1)' } });
