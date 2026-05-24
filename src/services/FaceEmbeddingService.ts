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

  async getEmbedding(inputData: Float32Array): Promise<Float32Array> {
    if (!this.model) await this.initialize();
    if (!this.model) throw new Error('Model failed to initialize');

    try {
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
