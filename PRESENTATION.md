# PRESENTATION CONTENT

## Slide 1: Title
- **Title**: SecureFaceAuth: Offline Biometric Identity
- **Subtitle**: Hackathon 7.0 Pitch

## Slide 2: Problem Statement
- Remote locations lack stable internet.
- High risk of spoofing with printed photos or iPads.
- Need: Secure, fast, 100% offline identity verification.

## Slide 3: Our Solution
- **Edge AI Mobile App**: Full facial recognition and liveness on-device.
- **Anti-Spoofing Engine**: Active challenge-response (Blink, Smile, Turn Head).

## Slide 4: Architecture
- React Native Vision Camera -> C++ Frame Processors -> TensorFlow Lite
- Encrypted MMKV Local Storage & Eventual Consistency Sync Queue.
