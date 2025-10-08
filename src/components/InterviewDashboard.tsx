import { useEffect, useState } from 'react';
import { useInterviewStore } from '@/store/useInterviewStore';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { VideoPreview } from './VideoPreview';
import { EmotionGauges } from './EmotionGauges';
import { AudioMetrics } from './AudioMetrics';
import { LiveTranscript } from './LiveTranscript';
import { FeedbackPanel } from './FeedbackPanel';
import { QuestionPanel } from './QuestionPanel';
import { AIStatusIndicator } from './AIStatusIndicator';
import { RealTimeFeedback } from './RealTimeFeedback';
// import { AdvancedSettings } from './AdvancedSettings';
import { Pause, Play, Square, Settings, Brain, Sun, Moon } from 'lucide-react';

export const InterviewDashboard = () => {
  const {
    currentSession,
    isRecording,
    isLowPowerMode,
    isDemoMode,
    pauseSession,
    resumeSession,
    endSession,
    toggleLowPower,
    toggleDemo,
    theme,
    toggleTheme,
  } = useInterviewStore();

  const [timer, setTimer] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (currentSession?.isActive && !currentSession.isPaused) {
      interval = setInterval(() => {
        const elapsed = Date.now() - currentSession.startTime.getTime();
        setTimer(Math.floor(elapsed / 1000));
      }, 1000);
    }
    
    return () => clearInterval(interval);
  }, [currentSession]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (!currentSession) {
    return null; // Return null so Index.tsx can render InterviewSetup instead
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-6 animate-in fade-in-0 duration-500">
      {/* Modern Header with Glass Effect */}
      <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 p-6 mb-8 transition-all duration-300 hover:shadow-2xl animate-in slide-in-from-top-4 duration-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6 animate-in slide-in-from-left-4 duration-500 delay-200">
            <div className="relative">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent transition-all duration-300">
                Interview Practice
              </h1>
              <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full transition-all duration-500"></div>
            </div>
            <div className="flex items-center gap-3">
              <div className={`relative flex items-center gap-2 px-4 py-2 rounded-full border-2 transition-all duration-500 hover:scale-105 ${
                isRecording 
                  ? 'bg-red-50 border-red-200 text-red-700 hover:bg-red-100' 
                  : 'bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100'
              }`}>
                <div className={`w-3 h-3 rounded-full animate-pulse transition-colors duration-300 ${
                  isRecording ? 'bg-red-500' : 'bg-amber-500'
                }`}></div>
                <span className="font-semibold text-sm transition-colors duration-300">
                  {isRecording ? 'LIVE RECORDING' : 'PAUSED'}
                </span>
              </div>
              <div className="bg-gray-100 px-4 py-2 rounded-full border border-gray-200 transition-all duration-300 hover:bg-gray-200 hover:scale-105">
                <span className="font-mono text-lg font-bold text-gray-700 transition-colors duration-300">
                  {formatTime(timer)}
                </span>
              </div>
              <div className="transition-transform duration-300 hover:scale-105">
                <AIStatusIndicator />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 animate-in slide-in-from-right-4 duration-500 delay-300">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleTheme}
              className="transition-all duration-300 hover:bg-gray-50 hover:scale-105"
              title="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 mr-2 transition-transform duration-300" />
              ) : (
                <Moon className="w-4 h-4 mr-2 transition-transform duration-300" />
              )}
              {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={toggleDemo}
              className={`transition-all duration-300 hover:scale-105 ${
                isDemoMode 
                  ? 'bg-blue-100 border-blue-300 text-blue-700 hover:bg-blue-200' 
                  : 'hover:bg-gray-50'
              }`}
            >
              <Brain className="w-4 h-4 mr-2 transition-transform duration-300" />
              {isDemoMode ? 'Demo Mode' : 'Live Mode'}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={toggleLowPower}
              className={`transition-all duration-300 ${
                isLowPowerMode 
                  ? 'bg-yellow-100 border-yellow-300 text-yellow-700 hover:bg-yellow-200' 
                  : 'hover:bg-gray-50'
              }`}
            >
              <Settings className="w-4 h-4 mr-2" />
              {isLowPowerMode ? 'Power Saver' : 'High Performance'}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content Grid - Enhanced Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 mb-8">
        {/* Left Panel - Video & Analytics */}
        <div className="xl:col-span-3 space-y-6 animate-in slide-in-from-left-4 duration-700">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-white/30 overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-[1.02]">
            <VideoPreview />
          </div>
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-white/30 overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-[1.02]">
            <EmotionGauges />
          </div>
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-white/30 overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-[1.02]">
            <AudioMetrics />
          </div>
        </div>

        {/* Center Panel - Interview Content */}
        <div className="xl:col-span-5 space-y-6 animate-in fade-in-0 zoom-in-95 duration-700 delay-200">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-white/30 overflow-hidden transition-all duration-300 hover:shadow-xl">
            <QuestionPanel question={currentSession.question} />
          </div>
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-white/30 overflow-hidden transition-all duration-300 hover:shadow-xl">
            <LiveTranscript />
          </div>
        </div>

        {/* Right Panel - Feedback Systems */}
        <div className="xl:col-span-4 space-y-6 animate-in slide-in-from-right-4 duration-700 delay-400">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-white/30 overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-[1.02]">
            <FeedbackPanel />
          </div>
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-white/30 overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-[1.02]">
            <RealTimeFeedback 
              isActive={isRecording && !currentSession.isPaused}
              onFeedbackReceived={(feedback) => {
                console.log('Feedback received:', feedback);
              }}
            />
          </div>
        </div>
      </div>

      {/* Footer Controls */}
      <Card className="p-4 bg-card/50 backdrop-blur border-border/50 transition-all duration-300 hover:shadow-lg animate-in slide-in-from-bottom-4 duration-700 delay-600">
        <div className="flex items-center justify-center gap-4">
          {currentSession.isPaused ? (
            <Button 
              onClick={resumeSession} 
              size="lg" 
              className="bg-gradient-brand transition-all duration-300 hover:scale-110 hover:shadow-xl animate-pulse-glow"
            >
              <Play className="w-5 h-5 mr-2 transition-transform duration-300" />
              Resume
            </Button>
          ) : (
            <Button 
              onClick={pauseSession} 
              variant="outline" 
              size="lg"
              className="transition-all duration-300 hover:scale-105 hover:shadow-md hover:bg-orange-50 border-orange-300 text-orange-700"
            >
              <Pause className="w-5 h-5 mr-2 transition-transform duration-300" />
              Pause
            </Button>
          )}
          
          <Button 
            onClick={endSession}
            variant="outline"
            size="lg"
            className="border-2 border-red-300 text-red-700 hover:bg-red-50 shadow-md transition-all duration-300 hover:scale-105 hover:shadow-lg px-8 py-3"
          >
            <Square className="w-6 h-6 mr-3 transition-transform duration-300" />
            End Interview
          </Button>
        </div>
        
        {/* Session Progress Indicator */}
        <div className="mt-6 pt-4 border-t border-gray-200 transition-all duration-300">
          <div className="flex items-center justify-between text-sm text-gray-600 mb-2 transition-colors duration-300">
            <span>Session Progress</span>
            <span className="font-mono">{formatTime(timer)}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${Math.min((timer / 1800) * 100, 100)}%` }}
            ></div>
          </div>
        </div>
      </Card>
    </div>
  );
};