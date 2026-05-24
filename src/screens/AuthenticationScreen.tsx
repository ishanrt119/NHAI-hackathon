import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Camera, useCameraDevice } from 'react-native-vision-camera';
import { LivenessInstructions } from '../components/LivenessInstructions';
import { FaceBoundingBox } from '../components/FaceBoundingBox';

const LIVENESS = ['BLINK', 'SMILE', 'TURN_LEFT', 'TURN_RIGHT'];

export const AuthenticationScreen: React.FC = () => {
  const device = useCameraDevice('front');
  const [step, setStep] = useState(0);
  const [auth, setAuth] = useState(false);
  
  useEffect(() => {
    const timer = setInterval(() => {
      if (step < LIVENESS.length) setStep(s => s + 1);
      else if (!auth) setAuth(true);
    }, 2000);
    return () => clearInterval(timer);
  }, [step, auth]);

  const getInst = () => auth ? 'Auth Success!' : `Action: ${LIVENESS[step]}`;
  if (!device) return <Text style={styles.txt}>Loading...</Text>;

  return (
    <View style={styles.container}>
      <Camera style={StyleSheet.absoluteFill} device={device} isActive={!auth} />
      <FaceBoundingBox x={100} y={200} width={200} height={250} isValid={auth} />
      <LivenessInstructions instruction={getInst()} isSuccess={auth} />
      {auth && <View style={styles.success}><Text style={styles.successTxt}>MATCH FOUND</Text></View>}
    </View>
  );
};
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'black' }, txt: { color: 'white', textAlign: 'center', marginTop: 50 },
  success: { position: 'absolute', bottom: 0, width: '100%', height: '30%', backgroundColor: 'rgba(16,185,129,0.9)', borderTopLeftRadius: 30, borderTopRightRadius: 30, justifyContent: 'center', alignItems: 'center' },
  successTxt: { color: 'white', fontSize: 32, fontWeight: 'bold' }
});
