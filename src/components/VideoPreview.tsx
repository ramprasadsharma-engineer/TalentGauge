import { useEffect, useRef, useState } from 'react';
import { useInterviewStore } from '@/store/useInterviewStore';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Camera, CameraOff, Loader2, Brain } from 'lucide-react';
import { faceDetectionService } from '@/services/faceDetectionService';
import { testCameraAccess } from '@/utils/cameraTest';

export const VideoPreview = () => {
  const { isDemoMode, isLowPowerMode, currentSession, updateEmotion, currentEmotion, toggleDemo } = useInterviewStore();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasPermission, setHasPermission] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [isModelLoading, setIsModelLoading] = useState(false);
  const [faceDetected, setFaceDetected] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [cameras, setCameras] = useState<MediaDeviceInfo[]>([]);
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>('');

  const listCameras = async () => {
    try {
      if (!navigator.mediaDevices?.enumerateDevices) return;
      const devices = await navigator.mediaDevices.enumerateDevices();
      const camDevices = devices.filter(d => d.kind === 'videoinput');
      setCameras(camDevices);
      if (selectedDeviceId === '' && camDevices.length > 0) {
        setSelectedDeviceId(camDevices[0].deviceId);
      }
    } catch (e) {
      console.warn('Failed to enumerate devices:', e);
    }
  };

  const requestCamera = async () => {
    setIsLoading(true);
    setCameraError(null);
    console.log('Requesting camera access...');
    
    try {
      // Check if mediaDevices is available
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Camera API not available in this environment');
      }

      const primaryConstraints: MediaStreamConstraints = {
        video: {
          width: isLowPowerMode ? 640 : 1280,
          height: isLowPowerMode ? 480 : 720,
          frameRate: isLowPowerMode ? 15 : 30,
          facingMode: 'user',
          ...(selectedDeviceId ? { deviceId: { exact: selectedDeviceId } } : {})
        }
      };

      const fallbackConstraints: MediaStreamConstraints = { video: { facingMode: 'user' } };
      const minimalConstraints: MediaStreamConstraints = { video: true };

      console.log('Requesting video stream with primary constraints:', primaryConstraints);

      let stream: MediaStream | null = null;
      try {
        stream = await navigator.mediaDevices.getUserMedia(primaryConstraints);
      } catch (primaryError: any) {
        console.warn('Primary constraints failed:', primaryError?.name || primaryError);
        if (primaryError?.name === 'OverconstrainedError' || primaryError?.name === 'NotFoundError') {
          try {
            console.log('Retrying with fallback constraints:', fallbackConstraints);
            stream = await navigator.mediaDevices.getUserMedia(fallbackConstraints);
          } catch (fallbackError: any) {
            console.warn('Fallback constraints failed:', fallbackError?.name || fallbackError);
            console.log('Retrying with minimal constraints:', minimalConstraints);
            stream = await navigator.mediaDevices.getUserMedia(minimalConstraints);
          }
        } else {
          // Retry once with minimal constraints for other errors too
          console.log('Retrying with minimal constraints due to non-overconstrained error');
          stream = await navigator.mediaDevices.getUserMedia(minimalConstraints);
        }
      }
      
      console.log('Camera stream obtained successfully:', stream);
      
      // Ensure the video element exists by showing it, then attach stream
      setShowVideo(true);
      const attach = async () => {
        if (!videoRef.current) {
          // wait one frame for ref to mount
          await new Promise(requestAnimationFrame);
        }
        if (videoRef.current) {
          const videoElement = videoRef.current;
          videoElement.srcObject = stream as MediaStream;
          try {
            await videoElement.play();
          } catch (playError) {
            console.warn('Video play() failed (may auto-play be blocked):', playError);
          }
          setHasPermission(true);
          console.log('Video element configured successfully');
        } else {
          console.error('Video ref not available after rendering');
        }
      };
      attach();
    } catch (error) {
      console.error('Camera access error:', error);
      
      // More detailed error handling
      let errorMessage = 'Unknown camera error';
      
      if (error instanceof Error) {
        if (error.name === 'NotAllowedError') {
          errorMessage = 'Camera permission denied. Please allow camera access.';
          console.error('Camera permission denied by user');
        } else if (error.name === 'NotFoundError') {
          errorMessage = 'No camera device found. Please connect a camera.';
          console.error('No camera device found');
        } else if (error.name === 'NotReadableError') {
          errorMessage = 'Camera is already in use by another application.';
          console.error('Camera is already in use by another application');
        } else if ((error as any).name === 'OverconstrainedError') {
          const constraint = (error as any).constraint || 'unknown constraint';
          errorMessage = `Camera constraints not supported (${constraint}). Try switching quality or devices.`;
          console.error('OverconstrainedError:', error);
        } else if ((window as any).isSecureContext === false) {
          errorMessage = 'Camera requires HTTPS or localhost. Please serve the app securely.';
          console.error('Insecure context: getUserMedia requires HTTPS/localhost');
        } else {
          errorMessage = `Camera error: ${error.message}`;
          console.error('Unexpected camera error:', error.message);
        }
      }
      
      setCameraError(errorMessage);
      setHasPermission(false);
    } finally {
      setIsLoading(false);
    }
  };

  const stopCamera = () => {
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setShowVideo(false);
    setHasPermission(false);
  };

  // Auto-start camera when session starts
  useEffect(() => {
    if (currentSession?.isActive && !isDemoMode && !hasPermission) {
      requestCamera();
    }
  }, [currentSession?.isActive, isDemoMode, hasPermission]);

  // Initialize face detection model when component mounts
  useEffect(() => {
    const initializeModel = async () => {
      if (!isDemoMode) {
        setIsModelLoading(true);
        const success = await faceDetectionService.initialize();
        if (!success) {
          console.warn('Face detection not available, falling back to demo mode');
        }
        setIsModelLoading(false);
      }
    };

    initializeModel();

    // Add camera test to window for debugging
    (window as any).testCamera = testCameraAccess;
    console.log('🎥 Camera test available! Run "testCamera()" in console to debug camera issues');

    // Cleanup on unmount
    return () => {
      faceDetectionService.dispose();
    };
  }, [isDemoMode]);

  // Load available cameras and react to device changes
  useEffect(() => {
    listCameras();
    const onChange = () => listCameras();
    navigator.mediaDevices?.addEventListener?.('devicechange', onChange);
    return () => navigator.mediaDevices?.removeEventListener?.('devicechange', onChange);
  }, []);

  // Real-time face detection and emotion analysis
  useEffect(() => {
    if (!showVideo || isDemoMode || !currentSession?.isActive || !videoRef.current) return;

    const analysisInterval = setInterval(async () => {
      if (videoRef.current) {
        const result = await faceDetectionService.detectFace(videoRef.current);
        setFaceDetected(result.faceDetected);
        
        if (result.faceDetected) {
          updateEmotion(result.emotions);
        }
      }
    }, 500); // Analyze every 500ms for good performance

    return () => clearInterval(analysisInterval);
  }, [showVideo, isDemoMode, currentSession?.isActive, updateEmotion]);

  // Simulate real-time emotion detection in demo mode
  useEffect(() => {
    if (!showVideo || !isDemoMode || !currentSession?.isActive) return;
    
    const emotionInterval = setInterval(() => {
      // Simulate live emotion detection with more realistic variations
      updateEmotion({
        joy: Math.max(0, Math.min(1, currentEmotion.joy + (Math.random() - 0.5) * 0.1)),
        confidence: Math.max(0, Math.min(1, currentEmotion.confidence + (Math.random() - 0.5) * 0.08)),
        stress: Math.max(0, Math.min(1, currentEmotion.stress + (Math.random() - 0.5) * 0.05)),
        focus: Math.max(0, Math.min(1, currentEmotion.focus + (Math.random() - 0.5) * 0.07)),
      });
    }, 500); // Update every 500ms for responsive feel

    return () => clearInterval(emotionInterval);
  }, [showVideo, isDemoMode, currentSession?.isActive, updateEmotion, currentEmotion]);

  return (
    <Card className="p-4 bg-card/50 backdrop-blur border-border/50">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
          <Camera className="w-5 h-5" />
          Video Preview
          {!isDemoMode && faceDetected && (
            <span className="inline-flex items-center gap-1 text-sm text-success">
              <Brain className="w-4 h-4" />
              AI Active
            </span>
          )}
        </h3>
        <div className="flex items-center gap-2">
          {!isDemoMode && (
            <div className="w-56">
              <Select value={selectedDeviceId} onValueChange={(v) => {
                setSelectedDeviceId(v);
                if (hasPermission) {
                  // restart camera with new device
                  stopCamera();
                  requestCamera();
                }
              }}>
                <SelectTrigger>
                  <SelectValue placeholder="Select camera" />
                </SelectTrigger>
                <SelectContent>
                  {cameras.map((d) => (
                    <SelectItem key={d.deviceId} value={d.deviceId}>
                      {d.label || `Camera ${d.deviceId.slice(0, 6)}`}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
        {hasPermission && (
          <Button
            variant="outline"
            size="sm"
            onClick={stopCamera}
            className="text-destructive hover:bg-destructive/10"
          >
            <CameraOff className="w-4 h-4" />
          </Button>
        )}
        </div>
      </div>

      {isModelLoading && !isDemoMode && (
        <div className="mb-4 p-3 bg-primary/10 rounded-lg">
          <div className="flex items-center gap-2 text-primary">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span className="text-sm">Loading AI face detection model...</span>
          </div>
        </div>
      )}

      <div className="relative aspect-video bg-muted rounded-lg overflow-hidden">
        {isDemoMode ? (
          <div className="absolute inset-0 bg-gradient-brand opacity-20 flex items-center justify-center">
            <div className="text-center">
              <Camera className="w-16 h-16 mx-auto mb-4 text-foreground/60" />
              <p className="text-foreground/80 font-medium">Demo Mode Active</p>
              <p className="text-sm text-muted-foreground">Simulated video feed</p>
            </div>
          </div>
        ) : (
          <>
            {/* Always render the video element to ensure ref availability */}
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              className={`w-full h-full object-cover ${showVideo ? '' : 'hidden'}`}
            />
            
            {/* Live emotion overlay with real-time data */}
            <div className="absolute top-4 left-4 space-y-2">
              <div className="bg-background/80 backdrop-blur px-3 py-1 rounded-full">
                <span className="text-sm font-medium text-foreground">
                  😊 Joy: {Math.round(currentEmotion.joy * 100)}%
                </span>
              </div>
              <div className="bg-background/80 backdrop-blur px-3 py-1 rounded-full">
                <span className="text-sm font-medium text-foreground">
                  💪 Confident: {Math.round(currentEmotion.confidence * 100)}%
                </span>
              </div>
              <div className="bg-background/80 backdrop-blur px-3 py-1 rounded-full">
                <span className="text-sm font-medium text-foreground">
                  🎯 Focus: {Math.round(currentEmotion.focus * 100)}%
                </span>
              </div>
            </div>

            {/* Recording indicator */}
            {currentSession?.isActive && (
              <div className="absolute top-4 right-4">
                <div className="flex items-center gap-2 bg-red-500/90 backdrop-blur px-3 py-1 rounded-full">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  <span className="text-white text-sm font-medium">LIVE</span>
                </div>
              </div>
            )}

            {/* Face detection indicator */}
            {!isDemoMode && (
              <div className="absolute bottom-4 right-4">
                <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                  faceDetected 
                    ? 'bg-success/20 text-success border border-success/30' 
                    : 'bg-warning/20 text-warning border border-warning/30'
                }`}>
                  <div className={`w-2 h-2 rounded-full ${
                    faceDetected ? 'bg-success animate-pulse' : 'bg-warning'
                  }`} />
                  {faceDetected ? 'Face Detected' : 'No Face'}
                </div>
              </div>
            )}
          </>
        )}
        {!isDemoMode && !showVideo && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center max-w-sm">
              {isLoading || isModelLoading ? (
                <>
                  <Loader2 className="w-16 h-16 mx-auto mb-4 animate-spin text-primary" />
                  <p className="text-foreground/80 font-medium">
                    {isModelLoading ? 'Loading AI Model...' : 'Accessing Camera...'}
                  </p>
                </>
              ) : cameraError ? (
                <>
                  <CameraOff className="w-16 h-16 mx-auto mb-4 text-destructive" />
                  <p className="text-destructive font-medium mb-2">Camera Access Failed</p>
                  <p className="text-sm text-muted-foreground mb-4">{cameraError}</p>
                  <div className="space-y-2">
                    <Button onClick={requestCamera} variant="outline" size="sm">
                      <Camera className="w-4 h-4 mr-2" />
                      Try Again
                    </Button>
                    <Button onClick={toggleDemo} variant="secondary" size="sm">
                      <Brain className="w-4 h-4 mr-2" />
                      Use Demo Mode
                    </Button>
                    <p className="text-xs text-muted-foreground">
                      💡 Demo mode simulates camera input for testing
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <Camera className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <Button onClick={requestCamera} className="bg-gradient-brand mb-2">
                    <Camera className="w-4 h-4 mr-2" />
                    Enable Camera
                  </Button>
                  <p className="text-xs text-muted-foreground">
                    Camera access required for AI emotion analysis
                  </p>
                </>
              )}
            </div>
          </div>
        )}
        
        {/* Quality indicator */}
        <div className="absolute bottom-4 right-4">
          <div className={`px-2 py-1 rounded text-xs font-medium ${
            isLowPowerMode 
              ? 'bg-warning/20 text-warning' 
              : 'bg-success/20 text-success'
          }`}>
            {isLowPowerMode ? 'Low Power' : 'HD Quality'}
          </div>
        </div>
      </div>
    </Card>
  );
};