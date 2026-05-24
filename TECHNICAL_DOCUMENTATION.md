# Technical Documentation: SecureFaceAuth

## 1. Problem Statement
Develop a mobile-based secure offline facial recognition and liveness detection system for remote locations.

## 2. Architecture Overview
```mermaid
graph TD
    Camera[Vision Camera] --> FrameProcessor
    FrameProcessor --> FaceMesh[MediaPipe Face Mesh]
    FaceMesh --> Liveness[Liveness Check: Blink/Smile/Turn]
    Liveness -- "If Passed" --> FaceNet[MobileFaceNet TFLite]
    FaceNet --> Embedding[192D Vector]
    Embedding --> CosineSim[Cosine Similarity vs Local DB]
    CosineSim --> Auth[Authentication Result]
```

## 3. AI Pipeline Explained
- **Liveness**: Face Mesh extracts 468 landmarks. Computes EAR (Blink), MAR (Smile), and Head Pose.
- **Face Recognition**: MobileFaceNet outputs a 192D vector. Cosine similarity threshold > 0.6 determines a match.
- **Storage**: Vectors stored offline via AES encrypted MMKV.
