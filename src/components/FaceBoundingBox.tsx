import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, { 
  useAnimatedStyle, 
  withSpring, 
  withTiming, 
  useSharedValue, 
  withRepeat, 
  withSequence,
  Easing
} from 'react-native-reanimated';

export type BoxStatus = 'SCANNING' | 'VERIFIED' | 'FAILED';

export const FaceBoundingBox: React.FC<{x: number; y: number; width: number; height: number; status: BoxStatus}> = ({ x, y, width, height, status }) => {
  const scanLineY = useSharedValue(0);

  useEffect(() => {
    scanLineY.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
        withTiming(0, { duration: 1500, easing: Easing.inOut(Easing.ease) })
      ),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: withSpring(x) }, { translateY: withSpring(y) }],
    width: withSpring(width),
    height: withSpring(height),
  }));

  const scanLineStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: scanLineY.value * height }],
    opacity: status === 'SCANNING' ? 0.8 : 0,
  }));

  const getColor = () => {
    if (status === 'VERIFIED') return '#10b981'; // Green
    if (status === 'FAILED') return '#ef4444'; // Red
    return '#3b82f6'; // Neon Blue
  };

  const cColor = getColor();

  return (
    <Animated.View style={[styles.boxContainer, animatedStyle]}>
      {/* Top Left */}
      <View style={[styles.corner, styles.topLeft, { borderColor: cColor }]} />
      {/* Top Right */}
      <View style={[styles.corner, styles.topRight, { borderColor: cColor }]} />
      {/* Bottom Left */}
      <View style={[styles.corner, styles.bottomLeft, { borderColor: cColor }]} />
      {/* Bottom Right */}
      <View style={[styles.corner, styles.bottomRight, { borderColor: cColor }]} />

      {/* Glow overlay */}
      <View style={[styles.overlay, { backgroundColor: cColor }]} />

      {/* Sweeping Scan Line */}
      <Animated.View style={[styles.scanLine, { backgroundColor: cColor, shadowColor: cColor }, scanLineStyle]} />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  boxContainer: { 
    position: 'absolute', 
  },
  overlay: {
    ...StyleSheet.absoluteFill,
    opacity: 0.1,
  },
  corner: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderColor: '#3b82f6',
  },
  topLeft: { top: 0, left: 0, borderTopWidth: 4, borderLeftWidth: 4, borderTopLeftRadius: 12 },
  topRight: { top: 0, right: 0, borderTopWidth: 4, borderRightWidth: 4, borderTopRightRadius: 12 },
  bottomLeft: { bottom: 0, left: 0, borderBottomWidth: 4, borderLeftWidth: 4, borderBottomLeftRadius: 12 },
  bottomRight: { bottom: 0, right: 0, borderBottomWidth: 4, borderRightWidth: 4, borderBottomRightRadius: 12 },
  scanLine: {
    position: 'absolute',
    width: '100%',
    height: 2,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 4,
  }
});
