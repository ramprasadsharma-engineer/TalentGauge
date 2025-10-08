import { create } from 'zustand';
import { localStorageService, StoredReport } from '@/services/localStorageService';

export interface EmotionData {
  joy: number;
  confidence: number;
  stress: number;
  focus: number;
}

export interface AudioMetrics {
  speakingRate: number;
  fillerWords: number;
  volumeLevel: number;
  pitchVariance: number;
}

export interface InterviewSession {
  id: string;
  startTime: Date;
  endTime?: Date;
  duration: number;
  question: string;
  jobRole?: string;
  interviewType?: string;
  transcript: string;
  emotions: EmotionData[];
  audioMetrics: AudioMetrics[];
  isActive: boolean;
  isPaused: boolean;
}

export interface FeedbackItem {
  id: string;
  type: 'success' | 'warning' | 'info';
  message: string;
  timestamp: Date;
  severity: number;
}

interface InterviewStore {
  // Session state
  currentSession: InterviewSession | null;
  isRecording: boolean;
  isLowPowerMode: boolean;
  isDemoMode: boolean;
  theme: 'light' | 'dark';
  
  // Real-time data
  currentEmotion: EmotionData;
  currentAudio: AudioMetrics;
  liveTranscript: string;
  feedbackItems: FeedbackItem[];
  
  // Actions
  startSession: (question: string, jobRole?: string, interviewType?: string) => void;
  endSession: () => void;
  pauseSession: () => void;
  resumeSession: () => void;
  updateEmotion: (emotion: EmotionData) => void;
  updateAudio: (audio: AudioMetrics) => void;
  updateTranscript: (text: string) => void;
  addFeedback: (feedback: Omit<FeedbackItem, 'id' | 'timestamp'>) => void;
  toggleLowPower: () => void;
  toggleDemo: () => void;
  toggleTheme: () => void;
  setTheme: (theme: 'light' | 'dark') => void;
  clearFeedback: () => void;
  reset: () => void;
  
  // Local storage methods
  saveSessionToStorage: () => void;
  loadSessionsFromStorage: () => InterviewSession[];
  generateReport: () => StoredReport | null;
}

export const useInterviewStore = create<InterviewStore>((set, get) => ({
  // Initial state
  currentSession: null,
  isRecording: false,
  isLowPowerMode: false,
  isDemoMode: false,
  theme: (() => {
    try {
      const saved = localStorage.getItem('theme');
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {}
    return 'light';
  })(),
  
  currentEmotion: {
    joy: 0.5,
    confidence: 0.6,
    stress: 0.3,
    focus: 0.7,
  },
  
  currentAudio: {
    speakingRate: 120,
    fillerWords: 0,
    volumeLevel: 0.5,
    pitchVariance: 0.4,
  },
  
  liveTranscript: '',
  feedbackItems: [],
  
  // Actions
  startSession: (question: string, jobRole?: string, interviewType?: string) => {
    const sessionId = `session_${Date.now()}`;
    const session: InterviewSession = {
      id: sessionId,
      startTime: new Date(),
      duration: 0,
      question,
      jobRole,
      interviewType,
      transcript: '',
      emotions: [],
      audioMetrics: [],
      isActive: true,
      isPaused: false,
    };
    
    set({
      currentSession: session,
      isRecording: true,
      liveTranscript: '',
      feedbackItems: [],
    });
  },
  
  endSession: () => {
    const { currentSession, liveTranscript } = get();
    if (currentSession) {
      const endTime = new Date();
      const duration = endTime.getTime() - currentSession.startTime.getTime();
      
      const updatedSession = {
        ...currentSession,
        endTime,
        duration,
        transcript: liveTranscript,
        isActive: false,
      };
      
      set({
        currentSession: updatedSession,
        isRecording: false,
      });
      
      // Auto-save to local storage
      localStorageService.saveSession(updatedSession);
    }
  },
  
  pauseSession: () => {
    set((state) => ({
      currentSession: state.currentSession 
        ? { ...state.currentSession, isPaused: true }
        : null,
      isRecording: false,
    }));
  },
  
  resumeSession: () => {
    set((state) => ({
      currentSession: state.currentSession 
        ? { ...state.currentSession, isPaused: false }
        : null,
      isRecording: true,
    }));
  },
  
  updateEmotion: (emotion: EmotionData) => {
    set((state) => ({
      currentEmotion: emotion,
      currentSession: state.currentSession 
        ? {
            ...state.currentSession,
            emotions: [...state.currentSession.emotions, emotion],
          }
        : null,
    }));
  },
  
  updateAudio: (audio: AudioMetrics) => {
    set((state) => ({
      currentAudio: audio,
      currentSession: state.currentSession 
        ? {
            ...state.currentSession,
            audioMetrics: [...state.currentSession.audioMetrics, audio],
          }
        : null,
    }));
  },
  
  updateTranscript: (text: string) => {
    set({ liveTranscript: text });
  },
  
  addFeedback: (feedback) => {
    const newFeedback: FeedbackItem = {
      ...feedback,
      id: `feedback_${Date.now()}`,
      timestamp: new Date(),
    };
    
    set((state) => ({
      feedbackItems: [newFeedback, ...state.feedbackItems].slice(0, 5), // Keep last 5
    }));
  },
  
  toggleLowPower: () => {
    set((state) => ({ isLowPowerMode: !state.isLowPowerMode }));
  },
  
  toggleDemo: () => {
    set((state) => ({ isDemoMode: !state.isDemoMode }));
  },

  toggleTheme: () => {
    set((state) => {
      const next = state.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('theme', next); } catch {}
      return { theme: next } as Partial<InterviewStore> as any;
    });
  },

  setTheme: (theme: 'light' | 'dark') => {
    try { localStorage.setItem('theme', theme); } catch {}
    set({ theme });
  },
  
  clearFeedback: () => {
    set({ feedbackItems: [] });
  },
  
  reset: () => {
    set({
      currentSession: null,
      isRecording: false,
      liveTranscript: '',
      feedbackItems: [],
      currentEmotion: {
        joy: 0.5,
        confidence: 0.6,
        stress: 0.3,
        focus: 0.7,
      },
      currentAudio: {
        speakingRate: 120,
        fillerWords: 0,
        volumeLevel: 0.5,
        pitchVariance: 0.4,
      },
    });
  },

  // Local storage methods
  saveSessionToStorage: () => {
    const { currentSession } = get();
    if (currentSession) {
      localStorageService.saveSession(currentSession);
    }
  },

  loadSessionsFromStorage: () => {
    return localStorageService.getSessions();
  },

  generateReport: () => {
    const { currentSession, feedbackItems } = get();
    if (!currentSession || !currentSession.endTime) return null;

    // Calculate scores based on session data
    const avgConfidence = currentSession.emotions.length > 0
      ? currentSession.emotions.reduce((sum, e) => sum + e.confidence, 0) / currentSession.emotions.length
      : 0.5;

    const avgClarity = currentSession.audioMetrics.length > 0
      ? 1 - (currentSession.audioMetrics.reduce((sum, a) => sum + a.fillerWords, 0) / currentSession.audioMetrics.length / 10)
      : 0.7;

    const avgPace = currentSession.audioMetrics.length > 0
      ? Math.min(currentSession.audioMetrics.reduce((sum, a) => sum + a.speakingRate, 0) / currentSession.audioMetrics.length / 200, 1)
      : 0.6;

    const overall = (avgConfidence + avgClarity + avgPace) / 3;

    const report: StoredReport = {
      id: `report_${currentSession.id}`,
      sessionId: currentSession.id,
      summary: `Interview completed with ${Math.round(overall * 100)}% overall performance. Duration: ${Math.round(currentSession.duration / 60000)} minutes.`,
      strengths: avgConfidence > 0.6 ? ['Strong confidence levels', 'Good emotional control'] : ['Completed the interview'],
      improvements: avgClarity < 0.6 ? ['Reduce filler words', 'Improve speech clarity'] : ['Continue practicing'],
      scores: {
        overall: Math.round(overall * 100),
        confidence: Math.round(avgConfidence * 100),
        clarity: Math.round(avgClarity * 100),
        pace: Math.round(avgPace * 100),
      },
      createdAt: new Date().toISOString(),
    };

    localStorageService.saveReport(report);
    return report;
  },
}));