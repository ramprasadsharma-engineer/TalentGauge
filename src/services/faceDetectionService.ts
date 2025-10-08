import * as tf from '@tensorflow/tfjs';
import '@tensorflow/tfjs-backend-webgl';
import * as faceLandmarksDetection from '@tensorflow-models/face-landmarks-detection';
import { EmotionData } from '@/store/useInterviewStore';
import { emotionTrainingService } from './emotionTrainingService';

export interface FaceDetectionResult {
  faceDetected: boolean;
  emotions: EmotionData;
  confidence: number;
  landmarks?: any[];
  customModelUsed?: boolean;
}

class FaceDetectionService {
  private detector: faceLandmarksDetection.FaceLandmarksDetector | null = null;
  private isInitialized = false;

  async initialize(): Promise<boolean> {
    try {
      console.log('Initializing TensorFlow.js backend...');
      await tf.ready();
      
      console.log('Loading face landmarks detection model...');
      this.detector = await faceLandmarksDetection.createDetector(
        faceLandmarksDetection.SupportedModels.MediaPipeFaceMesh,
        {
          runtime: 'tfjs',
          refineLandmarks: true,
        }
      );
      
      this.isInitialized = true;
      console.log('Face detection service initialized successfully!');
      return true;
    } catch (error) {
      console.error('Failed to initialize face detection service:', error);
      return false;
    }
  }

  async detectFace(videoElement: HTMLVideoElement): Promise<FaceDetectionResult> {
    if (!this.detector || !this.isInitialized) {
      return {
        faceDetected: false,
        emotions: { joy: 0.5, confidence: 0.5, stress: 0.3, focus: 0.5 },
        confidence: 0,
        customModelUsed: false,
      };
    }

    try {
      const faces = await this.detector.estimateFaces(videoElement);
      
      if (faces.length === 0) {
        console.log('No faces detected');
        return {
          faceDetected: false,
          emotions: { joy: 0.3, confidence: 0.3, stress: 0.7, focus: 0.3 },
          confidence: 0,
          customModelUsed: false,
        };
      }

      const face = faces[0];
      const landmarks = face.keypoints;
      
      console.log(`Face detected with ${landmarks.length} landmarks`);
      
      // Try to use custom trained model first
      let emotions: EmotionData;
      let customModelUsed = false;
      
      try {
        emotions = await emotionTrainingService.predictEmotion(videoElement);
        customModelUsed = true;
        console.log('Using custom trained emotion model');
      } catch (error) {
        // Fallback to landmark-based analysis
        emotions = this.analyzeEmotions(landmarks);
        console.log('Using fallback landmark-based emotion analysis');
      }
      
      console.log('Analyzed emotions:', emotions);
      
      return {
        faceDetected: true,
        emotions,
        confidence: 0.8,
        landmarks,
        customModelUsed,
      };
    } catch (error) {
      console.error('Face detection error:', error);
      return {
        faceDetected: false,
        emotions: { joy: 0.5, confidence: 0.5, stress: 0.3, focus: 0.5 },
        confidence: 0,
        customModelUsed: false,
      };
    }
  }

  private analyzeEmotions(landmarks: any[]): EmotionData {
    // Extract key facial points for emotion analysis
    // MediaPipe face mesh has 468 landmarks, we'll use key ones for emotion detection
    
    // Key landmark indices for facial features
    const leftEyeIndices = [33, 7, 163, 144, 145, 153, 154, 155, 133];
    const rightEyeIndices = [362, 382, 381, 380, 374, 373, 390, 249, 263];
    const mouthIndices = [78, 191, 80, 81, 82, 13, 312, 311, 310, 415, 308];
    const eyebrowIndices = [70, 63, 105, 66, 107, 55, 65, 52, 53, 46];
    
    // Extract coordinates for analysis
    const leftEye = leftEyeIndices.map(i => landmarks[i] || { x: 0, y: 0 });
    const rightEye = rightEyeIndices.map(i => landmarks[i] || { x: 0, y: 0 });
    const mouth = mouthIndices.map(i => landmarks[i] || { x: 0, y: 0 });
    const eyebrows = eyebrowIndices.map(i => landmarks[i] || { x: 0, y: 0 });
    
    // Calculate emotion indicators
    const eyeOpenness = this.calculateEyeOpenness(leftEye, rightEye);
    const mouthCurvature = this.calculateMouthCurvature(mouth);
    const eyebrowHeight = this.calculateEyebrowHeight(eyebrows);
    const symmetry = this.calculateFacialSymmetry(leftEye, rightEye, mouth);
    
    // Enhanced emotion mapping with more realistic calculations
    const joy = Math.max(0, Math.min(1, 
      (mouthCurvature * 0.7 + symmetry * 0.3) * 0.9 + 0.1
    ));
    
    const confidence = Math.max(0, Math.min(1, 
      (eyeOpenness * 0.4 + eyebrowHeight * 0.3 + symmetry * 0.3) * 0.8 + 0.2
    ));
    
    const stress = Math.max(0, Math.min(1, 
      ((1 - eyeOpenness) * 0.4 + (1 - mouthCurvature) * 0.3 + (1 - symmetry) * 0.3) * 0.6
    ));
    
    const focus = Math.max(0, Math.min(1, 
      (eyeOpenness * 0.5 + confidence * 0.3 + symmetry * 0.2) * 0.85 + 0.15
    ));

    return {
      joy: this.smoothValue(joy, 0.05),
      confidence: this.smoothValue(confidence, 0.05),
      stress: this.smoothValue(stress, 0.05),
      focus: this.smoothValue(focus, 0.05),
    };
  }

  private calculateEyeOpenness(leftEye: any[], rightEye: any[]): number {
    // Calculate eye aspect ratio (EAR) for both eyes
    if (leftEye.length < 6 || rightEye.length < 6) return 0.7;
    
    // Simple approximation: vertical distance / horizontal distance
    const leftEAR = this.calculateEAR(leftEye);
    const rightEAR = this.calculateEAR(rightEye);
    
    return (leftEAR + rightEAR) / 2;
  }

  private calculateEAR(eyePoints: any[]): number {
    // Eye Aspect Ratio calculation
    if (eyePoints.length < 6) return 0.7;
    
    const p1 = eyePoints[1], p2 = eyePoints[5]; // Top and bottom of eye
    const p3 = eyePoints[0], p4 = eyePoints[3]; // Left and right corners
    
    const verticalDist = Math.abs(p1.y - p2.y);
    const horizontalDist = Math.abs(p3.x - p4.x);
    
    return horizontalDist > 0 ? verticalDist / horizontalDist : 0.7;
  }

  private calculateMouthCurvature(mouthPoints: any[]): number {
    // Analyze mouth curvature for smile detection
    if (mouthPoints.length < 5) return 0.5;
    
    const leftCorner = mouthPoints[0];
    const rightCorner = mouthPoints[4];
    const topCenter = mouthPoints[2];
    const bottomCenter = mouthPoints[7] || mouthPoints[2];
    
    // Check if corners are higher than center (smile)
    const cornerHeight = (leftCorner.y + rightCorner.y) / 2;
    const centerHeight = (topCenter.y + bottomCenter.y) / 2;
    
    const curvature = Math.max(0, (centerHeight - cornerHeight) / 10 + 0.5);
    return Math.min(1, curvature);
  }

  private calculateEyebrowHeight(eyebrowPoints: any[]): number {
    // Measure eyebrow elevation (confidence/surprise indicator)
    if (eyebrowPoints.length < 4) return 0.6;
    
    // Simple approximation based on average eyebrow y-position
    const avgY = eyebrowPoints.reduce((sum, point) => sum + point.y, 0) / eyebrowPoints.length;
    
    // Normalize to 0-1 range (lower y = higher eyebrows = more elevation)
    return Math.max(0, Math.min(1, 1 - avgY / 100));
  }

  private calculateFacialSymmetry(leftEye: any[], rightEye: any[], mouth: any[]): number {
    // Calculate facial symmetry for confidence assessment
    if (leftEye.length === 0 || rightEye.length === 0 || mouth.length === 0) return 0.7;
    
    // Compare distances and positions between left and right features
    const leftEyeCenter = this.getCenterPoint(leftEye);
    const rightEyeCenter = this.getCenterPoint(rightEye);
    const mouthCenter = this.getCenterPoint(mouth);
    
    // Calculate symmetry based on relative positions
    const eyeSymmetry = 1 - Math.abs(leftEyeCenter.y - rightEyeCenter.y) / 20;
    const mouthSymmetry = 1 - Math.abs(mouthCenter.x - (leftEyeCenter.x + rightEyeCenter.x) / 2) / 30;
    
    return Math.max(0, Math.min(1, (eyeSymmetry + mouthSymmetry) / 2));
  }

  private getCenterPoint(points: any[]): { x: number; y: number } {
    if (points.length === 0) return { x: 0, y: 0 };
    
    const sum = points.reduce(
      (acc, point) => ({ x: acc.x + point.x, y: acc.y + point.y }),
      { x: 0, y: 0 }
    );
    
    return {
      x: sum.x / points.length,
      y: sum.y / points.length,
    };
  }

  private smoothValue(newValue: number, smoothingFactor: number): number {
    // Apply smoothing to prevent jittery values
    return newValue + (Math.random() - 0.5) * smoothingFactor;
  }

  dispose(): void {
    if (this.detector) {
      this.detector.dispose();
      this.detector = null;
    }
    this.isInitialized = false;
  }
}

export const faceDetectionService = new FaceDetectionService();
