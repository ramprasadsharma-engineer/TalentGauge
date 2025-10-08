import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Zap, 
  Play, 
  Pause, 
  RotateCcw, 
  CheckCircle,
  Clock,
  Volume2,
  VolumeX,
  Settings,
  ArrowRight
} from 'lucide-react';

interface QuickQuestion {
  id: string;
  question: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  timeLimit: number; // in seconds
  tips: string[];
}

const quickQuestions: QuickQuestion[] = [
  {
    id: 'q1',
    question: "Tell me about yourself in 60 seconds.",
    category: "General",
    difficulty: 'easy',
    timeLimit: 60,
    tips: [
      "Start with current role/status",
      "Highlight 2-3 key achievements",
      "Connect to the role you're applying for"
    ]
  },
  {
    id: 'q2',
    question: "Describe a challenging project you worked on recently.",
    category: "Behavioral",
    difficulty: 'medium',
    timeLimit: 120,
    tips: [
      "Use STAR method (Situation, Task, Action, Result)",
      "Focus on your specific contributions",
      "Quantify the impact when possible"
    ]
  },
  {
    id: 'q3',
    question: "Why do you want to work for our company?",
    category: "Motivation",
    difficulty: 'medium',
    timeLimit: 90,
    tips: [
      "Research the company's values and mission",
      "Connect your goals with company objectives",
      "Be specific about what attracts you"
    ]
  },
  {
    id: 'q4',
    question: "What's your greatest weakness?",
    category: "Self-Assessment",
    difficulty: 'hard',
    timeLimit: 75,
    tips: [
      "Choose a real weakness, not a strength in disguise",
      "Explain how you're working to improve",
      "Show self-awareness and growth mindset"
    ]
  },
  {
    id: 'q5',
    question: "Where do you see yourself in 5 years?",
    category: "Career Goals",
    difficulty: 'medium',
    timeLimit: 80,
    tips: [
      "Align your goals with potential career paths at the company",
      "Show ambition but stay realistic",
      "Mention skills you want to develop"
    ]
  }
];

interface QuickPracticeModeProps {
  onComplete?: (score: number) => void;
}

export const QuickPracticeMode: React.FC<QuickPracticeModeProps> = ({ onComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [timeLeft, setTimeLeft] = useState(quickQuestions[0].timeLimit);
  const [completedQuestions, setCompletedQuestions] = useState<string[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showTips, setShowTips] = useState(false);

  const currentQuestion = quickQuestions[currentQuestionIndex];
  const progress = ((currentQuestionIndex) / quickQuestions.length) * 100;

  React.useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive && !isPaused && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(time => {
          if (time <= 1) {
            handleQuestionComplete();
            return 0;
          }
          return time - 1;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, isPaused, timeLeft]);

  const handleStart = () => {
    setIsActive(true);
    setIsRecording(true);
    setIsPaused(false);
  };

  const handlePause = () => {
    setIsPaused(!isPaused);
    setIsRecording(!isPaused);
  };

  const [questionScores, setQuestionScores] = React.useState<number[]>([]);

  const handleQuestionComplete = () => {
    setCompletedQuestions(prev => [...prev, currentQuestion.id]);
    
    // Calculate score for this question based on time used and difficulty
    const timeUsed = currentQuestion.timeLimit - timeLeft;
    const timeScore = Math.min(100, (timeUsed / currentQuestion.timeLimit) * 120); // Reward efficiency
    
    // Difficulty multiplier
    const difficultyMultiplier = 
      currentQuestion.difficulty === 'easy' ? 0.9 : 
      currentQuestion.difficulty === 'medium' ? 1.0 : 1.1;
    
    // Random performance variation (75-95 range)
    const performanceVariation = 75 + Math.random() * 20;
    
    // Calculate final score for this question
    const questionScore = Math.round((timeScore * 0.4 + performanceVariation * 0.6) * difficultyMultiplier);
    setQuestionScores(prev => [...prev, questionScore]);
    
    if (currentQuestionIndex < quickQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setTimeLeft(quickQuestions[currentQuestionIndex + 1].timeLimit);
      setIsActive(false);
      setIsRecording(false);
      setIsPaused(false);
    } else {
      // Practice session complete - calculate overall score
      setIsActive(false);
      setIsRecording(false);
      const allScores = [...questionScores, questionScore];
      const finalScore = Math.round(allScores.reduce((a, b) => a + b, 0) / allScores.length);
      onComplete?.(finalScore);
    }
  };

  const handleReset = () => {
    setCurrentQuestionIndex(0);
    setTimeLeft(quickQuestions[0].timeLimit);
    setIsActive(false);
    setIsRecording(false);
    setIsPaused(false);
    setCompletedQuestions([]);
    setQuestionScores([]);
  };

  const handleSkip = () => {
    handleQuestionComplete();
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (completedQuestions.length === quickQuestions.length) {
    const avgScore = questionScores.length > 0 
      ? Math.round(questionScores.reduce((a, b) => a + b, 0) / questionScores.length)
      : 85;
    
    return (
      <Card className="p-8 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Quick Practice Complete!</h3>
        <p className="text-gray-600 mb-6">
          You've completed all {quickQuestions.length} practice questions. Great job!
        </p>
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div>
            <div className="text-2xl font-bold text-blue-600">5</div>
            <div className="text-sm text-gray-600">Questions</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-600">
              {quickQuestions.reduce((acc, q) => acc + q.timeLimit, 0)}s
            </div>
            <div className="text-sm text-gray-600">Total Time</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-600">{avgScore}</div>
            <div className="text-sm text-gray-600">Avg Score</div>
          </div>
        </div>
        
        {/* Individual Question Scores */}
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <h4 className="font-semibold text-gray-800 mb-3">Question Scores:</h4>
          <div className="grid grid-cols-5 gap-2">
            {questionScores.map((score, idx) => (
              <div key={idx} className="text-center">
                <div className={`text-lg font-bold ${
                  score >= 90 ? 'text-green-600' : 
                  score >= 75 ? 'text-blue-600' : 'text-orange-600'
                }`}>
                  {score}
                </div>
                <div className="text-xs text-gray-500">Q{idx + 1}</div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="flex gap-3 justify-center">
          <Button onClick={handleReset} variant="outline">
            <RotateCcw className="w-4 h-4 mr-2" />
            Practice Again
          </Button>
          <Button onClick={() => onComplete?.(avgScore)}>
            <ArrowRight className="w-4 h-4 mr-2" />
            View Detailed Report
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Progress Header */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-blue-600" />
            <span className="font-semibold">Quick Practice Mode</span>
          </div>
          <Badge variant="outline">
            {currentQuestionIndex + 1} / {quickQuestions.length}
          </Badge>
        </div>
        <Progress value={progress} className="h-2" />
      </Card>

      {/* Question Card */}
      <Card className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-3">
              <Badge variant="outline">{currentQuestion.category}</Badge>
              <Badge className={getDifficultyColor(currentQuestion.difficulty)}>
                {currentQuestion.difficulty}
              </Badge>
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              {currentQuestion.question}
            </h2>
          </div>
          <div className="text-right">
            <div className={`text-3xl font-bold ${timeLeft <= 10 ? 'text-red-600' : 'text-blue-600'}`}>
              {formatTime(timeLeft)}
            </div>
            <div className="text-sm text-gray-600">Time Remaining</div>
          </div>
        </div>

        {/* Timer Progress */}
        <Progress 
          value={(timeLeft / currentQuestion.timeLimit) * 100} 
          className={`h-2 mb-6 ${timeLeft <= 10 ? '[&>div]:bg-red-500' : ''}`}
        />

        {/* Recording Controls */}
        <div className="flex items-center justify-center gap-4 mb-6">
          {!isActive ? (
            <Button onClick={handleStart} size="lg" className="px-8">
              <Play className="w-5 h-5 mr-2" />
              Start Recording
            </Button>
          ) : (
            <div className="flex items-center gap-3">
              <Button onClick={handlePause} variant="outline">
                {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
              </Button>
              <div className="flex items-center gap-2">
                {isRecording && (
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium">Recording...</span>
                  </div>
                )}
              </div>
              <Button onClick={() => setIsMuted(!isMuted)} variant="outline" size="sm">
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </Button>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between">
          <Button 
            variant="ghost" 
            onClick={() => setShowTips(!showTips)}
            className="text-blue-600"
          >
            💡 {showTips ? 'Hide' : 'Show'} Tips
          </Button>
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleReset}>
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset
            </Button>
            <Button onClick={handleSkip} disabled={!isActive}>
              <ArrowRight className="w-4 h-4 mr-2" />
              Next Question
            </Button>
          </div>
        </div>

        {/* Tips Section */}
        {showTips && (
          <Card className="mt-4 p-4 bg-blue-50 border-blue-200">
            <h4 className="font-semibold text-blue-900 mb-2">💡 Tips for this question:</h4>
            <ul className="space-y-1">
              {currentQuestion.tips.map((tip, index) => (
                <li key={index} className="text-sm text-blue-800 flex items-start gap-2">
                  <span className="text-blue-600 mt-1">•</span>
                  {tip}
                </li>
              ))}
            </ul>
          </Card>
        )}
      </Card>

      {/* Completed Questions */}
      {completedQuestions.length > 0 && (
        <Card className="p-4">
          <h3 className="font-semibold mb-3">Completed Questions</h3>
          <div className="flex flex-wrap gap-2">
            {completedQuestions.map((questionId) => {
              const question = quickQuestions.find(q => q.id === questionId);
              return question ? (
                <Badge key={questionId} variant="default" className="bg-green-100 text-green-800">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  {question.category}
                </Badge>
              ) : null;
            })}
          </div>
        </Card>
      )}
    </div>
  );
};
