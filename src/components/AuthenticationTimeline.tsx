import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  withSpring, 
  withSequence, 
  withRepeat,
  interpolateColor
} from 'react-native-reanimated';
import { ScanFace, Eye, Smile, RefreshCw, ShieldCheck, XCircle } from 'lucide-react-native';

export type TimelineStep = 'FACE' | 'BLINK' | 'SMILE' | 'TURN' | 'AUTH';

interface TimelineProps {
  currentStep: number; // 0 to 4
  status: 'PROCESSING' | 'SUCCESS' | 'FAILED';
}

const STEPS = [
  { id: 'FACE', label: 'Face Detected', Icon: ScanFace },
  { id: 'BLINK', label: 'Blink Verified', Icon: Eye },
  { id: 'SMILE', label: 'Smile Verified', Icon: Smile },
  { id: 'TURN', label: 'Head Turn Verified', Icon: RefreshCw },
  { id: 'AUTH', label: 'Identity Authenticated', Icon: ShieldCheck },
];

export const AuthenticationTimeline: React.FC<TimelineProps> = ({ currentStep, status }) => {
  const shake = useSharedValue(0);

  useEffect(() => {
    if (status === 'FAILED') {
      shake.value = withSequence(
        withTiming(10, { duration: 50 }),
        withTiming(-10, { duration: 50 }),
        withTiming(10, { duration: 50 }),
        withTiming(0, { duration: 50 })
      );
    }
  }, [status]);

  const containerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shake.value }],
    borderColor: withTiming(
      status === 'FAILED' ? 'rgba(239,68,68,0.5)' : 
      status === 'SUCCESS' ? 'rgba(16,185,129,0.5)' : 'rgba(255,255,255,0.1)'
    ),
  }));

  return (
    <Animated.View style={[styles.container, containerStyle]}>
      {STEPS.map((step, index) => {
        const isPast = index < currentStep;
        const isCurrent = index === currentStep;
        
        let color = '#52525b'; // default inactive
        if (isPast) color = '#10b981'; // success green
        if (isCurrent && status === 'PROCESSING') color = '#3b82f6'; // processing blue
        if (isCurrent && status === 'FAILED') color = '#ef4444'; // failed red
        if (isCurrent && status === 'SUCCESS') color = '#10b981'; // finished green

        return (
          <View key={step.id} style={styles.stepRow}>
            <View style={styles.iconContainer}>
              <step.Icon color={color} size={20} />
              {/* Connecting line */}
              {index < STEPS.length - 1 && (
                <View style={[styles.line, { backgroundColor: isPast ? '#10b981' : '#3f3f46' }]} />
              )}
            </View>
            <Text style={[styles.label, { color: isPast || isCurrent ? '#f4f4f5' : '#71717a' }]}>
              {step.label}
            </Text>
            {isCurrent && status === 'PROCESSING' && (
              <AnimatedPulse color={color} />
            )}
          </View>
        );
      })}
    </Animated.View>
  );
};

const AnimatedPulse = ({ color }: { color: string }) => {
  const pulse = useSharedValue(0.5);
  useEffect(() => {
    pulse.value = withRepeat(withTiming(1, { duration: 600 }), -1, true);
  }, []);
  const style = useAnimatedStyle(() => ({ opacity: pulse.value }));
  
  return <Animated.View style={[styles.pulseDot, { backgroundColor: color }, style]} />;
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 20,
    top: 50,
    backgroundColor: 'rgba(20, 20, 25, 0.85)',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    minWidth: 200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 40,
  },
  iconContainer: {
    width: 24,
    alignItems: 'center',
    marginRight: 12,
  },
  line: {
    position: 'absolute',
    top: 24,
    width: 2,
    height: 16,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    flex: 1,
  },
  pulseDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginLeft: 8,
  }
});
