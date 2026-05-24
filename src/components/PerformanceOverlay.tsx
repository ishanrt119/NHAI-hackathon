import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing, withSequence } from 'react-native-reanimated';
import { ShieldCheck, Cpu, WifiOff, Users, Activity } from 'lucide-react-native';

export interface PerformanceStats {
  fps: number;
  inferenceTime: number;
  faces: number;
  livenessStatus: 'VERIFYING' | 'VERIFIED' | 'FAILED';
  confidence: number;
}

export const PerformanceOverlay: React.FC<PerformanceStats> = ({ fps, inferenceTime, faces, livenessStatus, confidence }) => {
  const pulse = useSharedValue(1);

  useEffect(() => {
    pulse.value = withRepeat(
      withSequence(
        withTiming(1.2, { duration: 800, easing: Easing.ease }),
        withTiming(1, { duration: 800, easing: Easing.ease })
      ),
      -1,
      true
    );
  }, []);

  const pulseStyle = useAnimatedStyle(() => ({
    opacity: pulse.value * 0.7,
    transform: [{ scale: pulse.value * 1.05 }],
  }));

  const getStatusColor = () => {
    if (livenessStatus === 'VERIFIED') return '#10b981';
    if (livenessStatus === 'FAILED') return '#ef4444';
    return '#eab308';
  };

  return (
    <View style={styles.container}>
      {/* Offline Badge */}
      <View style={styles.badgeContainer}>
        <Animated.View style={[styles.badgeDot, pulseStyle]} />
        <Text style={styles.badgeText}>OFFLINE EDGE-AI MODE</Text>
      </View>

      {/* Metrics Panel */}
      <View style={styles.glassPanel}>
        <View style={styles.row}>
          <Activity color="#a8a29e" size={14} />
          <Text style={styles.label}>FPS:</Text>
          <Text style={styles.value}>{Math.round(fps)}</Text>
        </View>

        <View style={styles.row}>
          <Cpu color="#a8a29e" size={14} />
          <Text style={styles.label}>Inference:</Text>
          <Text style={styles.value}>{Math.round(inferenceTime)}ms</Text>
        </View>

        <View style={styles.row}>
          <Users color="#a8a29e" size={14} />
          <Text style={styles.label}>Faces:</Text>
          <Text style={styles.value}>{faces}</Text>
        </View>

        <View style={styles.row}>
          <WifiOff color="#a8a29e" size={14} />
          <Text style={styles.label}>Network:</Text>
          <Text style={[styles.value, { color: '#10b981' }]}>Offline</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.row}>
          <ShieldCheck color={getStatusColor()} size={14} />
          <Text style={styles.label}>Liveness:</Text>
          <Text style={[styles.value, { color: getStatusColor() }]}>{livenessStatus}</Text>
        </View>
        
        {confidence > 0 && (
          <View style={styles.row}>
            <Text style={styles.label}>Confidence:</Text>
            <Text style={styles.value}>{(confidence * 100).toFixed(1)}%</Text>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 50,
    right: 20,
    alignItems: 'flex-end',
    zIndex: 100,
  },
  badgeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: 'rgba(16,185,129,0.3)',
  },
  badgeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10b981',
    marginRight: 8,
    shadowColor: '#10b981',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 5,
  },
  badgeText: {
    color: '#10b981',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  glassPanel: {
    backgroundColor: 'rgba(20, 20, 25, 0.85)',
    borderRadius: 16,
    padding: 14,
    minWidth: 160,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  label: {
    color: '#a8a29e',
    fontSize: 12,
    marginLeft: 6,
    flex: 1,
    fontWeight: '600',
  },
  value: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
    fontVariant: ['tabular-nums'],
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.1)',
    marginVertical: 8,
  }
});
