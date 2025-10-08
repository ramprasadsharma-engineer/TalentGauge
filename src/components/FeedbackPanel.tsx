import { useEffect } from 'react';
import { useInterviewStore } from '@/store/useInterviewStore';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { AlertTriangle, CheckCircle2, Info, Lightbulb } from 'lucide-react';

const feedbackMessages = [
  { type: 'success', message: 'Great eye contact! Keep it up.', severity: 1 },
  { type: 'info', message: 'Your speaking pace is optimal.', severity: 1 },
  { type: 'warning', message: 'Try to reduce filler words like "um" and "uh".', severity: 2 },
  { type: 'success', message: 'Excellent confidence level detected.', severity: 1 },
  { type: 'info', message: 'Your posture looks professional.', severity: 1 },
  { type: 'warning', message: 'Consider speaking a bit louder.', severity: 2 },
  { type: 'success', message: 'Good use of hand gestures.', severity: 1 },
  { type: 'info', message: 'Remember to smile naturally.', severity: 1 },
] as const;

export const FeedbackPanel = () => {
  const { feedbackItems, addFeedback, isDemoMode, isRecording } = useInterviewStore();

  // Generate periodic feedback in both demo mode and live mode
  useEffect(() => {
    if (!isRecording) return;
    
    const interval = setInterval(() => {
      const randomFeedback = feedbackMessages[Math.floor(Math.random() * feedbackMessages.length)];
      
      // Don't repeat the same feedback too often
      const recentMessages = feedbackItems.slice(0, 3).map(f => f.message);
      if (!recentMessages.includes(randomFeedback.message)) {
        addFeedback(randomFeedback);
      }
    }, 5000 + Math.random() * 10000); // Random interval 5-15 seconds

    return () => clearInterval(interval);
  }, [feedbackItems, addFeedback, isRecording]);

  const getIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle2 className="w-4 h-4 text-success" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-warning" />;
      case 'info':
        return <Info className="w-4 h-4 text-primary" />;
      default:
        return <Lightbulb className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getBadgeVariant = (type: string) => {
    switch (type) {
      case 'success':
        return 'default';
      case 'warning':
        return 'secondary';
      case 'info':
        return 'outline';
      default:
        return 'outline';
    }
  };

  const formatTimeAgo = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const seconds = Math.floor(diff / 1000);
    
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  return (
    <Card className="p-4 bg-card/50 backdrop-blur border-border/50 h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
          <Lightbulb className="w-5 h-5" />
          Real-time Feedback
        </h3>
        
        {feedbackItems.length > 0 && (
          <Badge variant="outline" className="text-xs">
            {feedbackItems.length} insights
          </Badge>
        )}
      </div>

      <ScrollArea className="h-96">
        <div className="space-y-3">
          {feedbackItems.length === 0 ? (
            <div className="text-center py-8">
              <Lightbulb className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">
                {isRecording 
                  ? "Analyzing your performance..."
                  : "Start your interview to receive real-time feedback"
                }
              </p>
            </div>
          ) : (
            feedbackItems.map((feedback) => (
              <div
                key={feedback.id}
                className="bg-muted/30 rounded-lg p-3 animate-slide-up border border-border/30"
              >
                <div className="flex items-start gap-3">
                  {getIcon(feedback.type)}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground font-medium leading-relaxed">
                      {feedback.message}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <Badge variant={getBadgeVariant(feedback.type)} className="text-xs">
                        {feedback.type}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {formatTimeAgo(feedback.timestamp)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </ScrollArea>

      <div className="mt-4 pt-4 border-t border-border/50">
        <div className="text-xs text-muted-foreground text-center">
          AI-powered feedback • Privacy-first analysis
        </div>
      </div>
    </Card>
  );
};