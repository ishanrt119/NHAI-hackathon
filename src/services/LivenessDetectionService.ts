import type { Face } from 'react-native-vision-camera-face-detector';

export type LivenessAction = 'BLINK' | 'SMILE' | 'TURN_LEFT' | 'TURN_RIGHT';

class LivenessDetectionService {
  private readonly BLINK_THRESHOLD = 0.2; // Eye open probability < 0.2 is a blink
  private readonly SMILE_THRESHOLD = 0.7; // Smiling probability > 0.7 is a smile
  private readonly YAW_THRESHOLD = 20; // Head turn in degrees

  /**
   * Verifies if the current face fulfills the requested liveness action
   * using MLKit Face Detection probabilities.
   */
  verifyAction(action: LivenessAction, face: Face): boolean {
    switch (action) {
      case 'BLINK':
        return this.detectBlink(face);
      case 'SMILE':
        return this.detectSmile(face);
      case 'TURN_LEFT':
        return this.detectHeadTurn(face, 'LEFT');
      case 'TURN_RIGHT':
        return this.detectHeadTurn(face, 'RIGHT');
      default:
        return false;
    }
  }

  private detectBlink(face: Face): boolean {
    // If either eye has a high probability of being closed, consider it a blink
    const leftClosed = face.leftEyeOpenProbability !== undefined && face.leftEyeOpenProbability < this.BLINK_THRESHOLD;
    const rightClosed = face.rightEyeOpenProbability !== undefined && face.rightEyeOpenProbability < this.BLINK_THRESHOLD;
    
    return leftClosed || rightClosed;
  }

  private detectSmile(face: Face): boolean {
    return face.smilingProbability !== undefined && face.smilingProbability > this.SMILE_THRESHOLD;
  }

  private detectHeadTurn(face: Face, direction: 'LEFT' | 'RIGHT'): boolean {
    // MLKit's yawAngle: 
    // Positive -> looking to the right (from user's perspective, they turn their head RIGHT)
    // Negative -> looking to the left
    if (face.yawAngle === undefined) return false;

    if (direction === 'LEFT') {
      return face.yawAngle < -this.YAW_THRESHOLD;
    } else {
      return face.yawAngle > this.YAW_THRESHOLD;
    }
  }
}

export default new LivenessDetectionService();
