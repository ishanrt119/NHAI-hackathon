import { FaceLandmarks } from '../services/LivenessDetectionService';

export function estimateHeadPose(landmarks: FaceLandmarks): number {
  if (!landmarks.nose || !landmarks.leftCheek || !landmarks.rightCheek) return 0;
  const leftDist = Math.abs(landmarks.nose.x - landmarks.leftCheek.x);
  const rightDist = Math.abs(landmarks.rightCheek.x - landmarks.nose.x);
  if (leftDist === 0 && rightDist === 0) return 0;
  const ratio = leftDist / (leftDist + rightDist);
  return (ratio - 0.5) * 180;
}
