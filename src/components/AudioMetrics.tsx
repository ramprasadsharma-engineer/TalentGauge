import { useEffect } from 'react';
import { useInterviewStore } from '@/store/useInterviewStore';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Mic } from 'lucide-react';

export const AudioMetrics = () => {
  const { currentAudio, updateAudio, isDemoMode, isRecording } = useInterviewStore();

  useEffect(() => {
    if (!isRecording) return;
    
    const interval = setInterval(() => {
      // More realistic variations - speaking rate around 120-160 WPM with fluctuation
      const baseRate = 120 + Math.random() * 40;
      const variation = (Math.random() - 0.5) * 20;
      
      updateAudio({
        speakingRate: Math.max(80, Math.min(200, currentAudio.speakingRate * 0.7 + (baseRate + variation) * 0.3)),
        fillerWords: Math.max(0, currentAudio.fillerWords + Math.floor((Math.random() - 0.8) * 2)), // Slowly accumulate
        volumeLevel: Math.max(0.1, Math.min(1, currentAudio.volumeLevel + (Math.random() - 0.5) * 0.15)),
        pitchVariance: Math.max(0, Math.min(1, currentAudio.pitchVariance + (Math.random() - 0.5) * 0.12)),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [currentAudio, updateAudio, isRecording]);

  return (
    <div className="p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-3 rounded-xl shadow-lg">
          <Mic className="h-6 w-6 text-white" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-gray-800">Audio Analysis</h3>
          <p className="text-sm text-gray-600">Real-time voice metrics</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 gap-4">
        {/* Speaking Rate */}
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-200">
          <div className="flex justify-between items-center mb-3">
            <span className="font-semibold text-blue-700">Speaking Rate</span>
            <span className="text-lg font-bold text-blue-800">{Math.round(currentAudio.speakingRate)} WPM</span>
          </div>
          <div className="h-2 bg-blue-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-blue-400 to-blue-600 transition-all duration-500"
              style={{ width: `${(currentAudio.speakingRate / 200) * 100}%` }}
            />
          </div>
        </div>
        
        {/* Volume Level */}
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
          <div className="flex justify-between items-center mb-3">
            <span className="font-semibold text-green-700">Volume Level</span>
            <span className="text-lg font-bold text-green-800">{Math.round(currentAudio.volumeLevel * 100)}%</span>
          </div>
          <div className="h-2 bg-green-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-green-400 to-green-600 transition-all duration-500"
              style={{ width: `${currentAudio.volumeLevel * 100}%` }}
            />
          </div>
        </div>
        
        {/* Pitch Variance */}
        <div className="bg-gradient-to-br from-purple-50 to-violet-50 rounded-xl p-4 border border-purple-200">
          <div className="flex justify-between items-center mb-3">
            <span className="font-semibold text-purple-700">Pitch Variance</span>
            <span className="text-lg font-bold text-purple-800">{Math.round(currentAudio.pitchVariance * 100)}%</span>
          </div>
          <div className="h-2 bg-purple-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-purple-400 to-purple-600 transition-all duration-500"
              style={{ width: `${currentAudio.pitchVariance * 100}%` }}
            />
          </div>
        </div>
        
        {/* Filler Words */}
        <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-4 border border-orange-200">
          <div className="flex justify-between items-center">
            <span className="font-semibold text-orange-700">Filler Words</span>
            <span className={`text-2xl font-bold ${
              currentAudio.fillerWords > 5 ? 'text-red-600' : 
              currentAudio.fillerWords > 2 ? 'text-orange-600' : 'text-green-600'
            }`}>
              {currentAudio.fillerWords}
            </span>
          </div>
          <p className="text-xs text-gray-500 mt-2">um, uh, like, you know...</p>
        </div>
      </div>
    </div>
  );
};