# SecureFaceAuth - Hackathon 7.0

A cross-platform React Native mobile application for secure offline facial recognition and liveness detection.

## Features
- **100% Offline Processing**: All ML inferences happen on-device without any internet dependency.
- **Liveness Detection**: Prevent spoofing via 3D facial landmarks (Blink, Smile, Head Turn).
- **Fast Authentication**: < 1 second face matching using MobileFaceNet and Cosine Similarity.
- **Encrypted Local Storage**: Biometric embeddings are stored using MMKV with encryption.
- **Cross-Platform**: Works smoothly on iOS and Android.

## Setup & Installation
1. Install dependencies: `npm install`
2. iOS Setup: `cd ios && pod install && cd ..`
3. Add `mobilefacenet.tflite` to `assets/models/`.
4. Run: `npm run android` or `npm run ios`
