import { loadTensorflowModel, TensorflowModel } from 'react-native-fast-tflite';

class FaceEmbeddingService {
  private model: TensorflowModel | null = null;
  private isInitializing = false;

  async initialize() {
    if (this.model || this.isInitializing) return;
    this.isInitializing = true;
    try {
      this.model = await loadTensorflowModel(require('../../assets/models/mobilefacenet.tflite'));
      console.log('MobileFaceNet Model loaded successfully.');
    } catch (error) {
      console.error('Failed to load Face Embedding Model:', error);
      throw error;
    } finally {
      this.isInitializing = false;
    }
  }

  /**
   * Processes a raw camera frame buffer into a 112x112 Float32Array
   * by sampling pixels from the bounding box (Nearest Neighbor approach).
   * Note: In a production enterprise app, this should be a C++ JSI module.
   */
  public processFrameToBuffer(
    frameData: Uint8Array,
    frameWidth: number,
    frameHeight: number,
    faceBounds: { x: number, y: number, width: number, height: number }
  ): Float32Array {
    const targetSize = 112;
    const tensor = new Float32Array(targetSize * targetSize * 3);
    
    const scaleX = faceBounds.width / targetSize;
    const scaleY = faceBounds.height / targetSize;

    for (let y = 0; y < targetSize; y++) {
      for (let x = 0; x < targetSize; x++) {
        // Nearest neighbor mapping to original frame
        const srcX = Math.floor(faceBounds.x + x * scaleX);
        const srcY = Math.floor(faceBounds.y + y * scaleY);
        
        // Ensure within bounds
        const safeX = Math.max(0, Math.min(srcX, frameWidth - 1));
        const safeY = Math.max(0, Math.min(srcY, frameHeight - 1));

        // 4 bytes per pixel (RGBA or BGRA)
        const srcIndex = (safeY * frameWidth + safeX) * 4;
        const targetIndex = (y * targetSize + x) * 3;

        // Normalize RGB values to [-1, 1] as typically expected by MobileFaceNet
        tensor[targetIndex] = (frameData[srcIndex] - 127.5) / 128.0;     // R
        tensor[targetIndex + 1] = (frameData[srcIndex + 1] - 127.5) / 128.0; // G
        tensor[targetIndex + 2] = (frameData[srcIndex + 2] - 127.5) / 128.0; // B
      }
    }
    
    return tensor;
  }

  async getEmbedding(inputData: Float32Array): Promise<Float32Array> {
    if (!this.model) await this.initialize();
    if (!this.model) throw new Error('Model failed to initialize');

    try {
      // Execute fast-tflite model
      const outputs = await this.model.run([inputData]);
      const rawEmbedding = outputs[0] as Float32Array;
      return this.l2Normalize(rawEmbedding);
    } catch (error) {
      console.error('Inference error:', error);
      throw error;
    }
  }

  private l2Normalize(embedding: Float32Array): Float32Array {
    let sumSq = 0;
    for (let i = 0; i < embedding.length; i++) sumSq += embedding[i] * embedding[i];
    const norm = Math.sqrt(sumSq);
    const normalized = new Float32Array(embedding.length);
    for (let i = 0; i < embedding.length; i++) normalized[i] = embedding[i] / norm;
    return normalized;
  }
}

export default new FaceEmbeddingService();
