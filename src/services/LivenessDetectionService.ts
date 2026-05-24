import { getEAR } from '../utils/EyeAspectRatioUtils';
import { estimateHeadPose } from '../utils/HeadPoseEstimator';

export type LivenessAction = 'BLINK' | 'SMILE' | 'TURN_LEFT' | 'TURN_RIGHT';

export interface FaceLandmarks {
  leftEye: { x: number; y: number }[];
  rightEye: { x: number; y: number }[];
  mouth: { x: number; y: number }[];
  nose: { x: number; y: number };
  leftCheek: { x: number; y: number };
  rightCheek: { x: number; y: number };
}

class LivenessDetectionService {
  private readonly EAR_THRESHOLD = 0.2;
  private readonly MAR_THRESHOLD = 0.5;
  private readonly POSE_THRESHOLD = 15;

  verifyAction(action: LivenessAction, landmarks: FaceLandmarks): boolean {
    switch (action) {
      case 'BLINK': return this.detectBlink(landmarks);
      case 'SMILE': return this.detectSmile(landmarks);
      case 'TURN_LEFT': return this.detectHeadTurn(landmarks, 'LEFT');
      case 'TURN_RIGHT': return this.detectHeadTurn(landmarks, 'RIGHT');
      default: return false;
    }
  }

  private detectBlink(landmarks: FaceLandmarks): boolean {
    if (!landmarks.leftEye || !landmarks.rightEye) return false;
    const avgEAR = (getEAR(landmarks.leftEye) + getEAR(landmarks.rightEye)) / 2.0;
    return avgEAR < this.EAR_THRESHOLD;
  }

  private detectSmile(landmarks: FaceLandmarks): boolean {
    if (!landmarks.mouth || landmarks.mouth.length < 6) return false;
    const pLeft = landmarks.mouth[0];
    const pRight = landmarks.mouth[2];
    const pTop = landmarks.mouth[1];
    const pBottom = landmarks.mouth[3];
    const height = Math.hypot(pTop.x - pBottom.x, pTop.y - pBottom.y);
    const width = Math.hypot(pLeft.x - pRight.x, pLeft.y - pRight.y);
    return (height / width) > this.MAR_THRESHOLD;
  }

  private detectHeadTurn(landmarks: FaceLandmarks, direction: 'LEFT' | 'RIGHT'): boolean {
    const yaw = estimateHeadPose(landmarks);
    return direction === 'LEFT' ? yaw > this.POSE_THRESHOLD : yaw < -this.POSE_THRESHOLD;
  }
}

export default new LivenessDetectionService();
