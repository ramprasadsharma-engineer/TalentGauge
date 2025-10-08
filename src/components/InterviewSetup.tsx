import { useState } from 'react';
import { useInterviewStore } from '@/store/useInterviewStore';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { LoadingOverlay } from '@/components/LoadingOverlay';
import { Briefcase, Play, Settings, Users, FileText, ExternalLink, Zap, BarChart3, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const jobRoles = [
  { id: 'software-engineer', title: 'Software Engineer', level: 'Mid-Level' },
  { id: 'product-manager', title: 'Product Manager', level: 'Senior' },
  { id: 'data-scientist', title: 'Data Scientist', level: 'Entry-Level' },
  { id: 'ux-designer', title: 'UX Designer', level: 'Mid-Level' },
  { id: 'marketing-manager', title: 'Marketing Manager', level: 'Senior' },
  { id: 'sales-representative', title: 'Sales Representative', level: 'Entry-Level' },
];

const interviewTypes = [
  { id: 'behavioral', title: 'Behavioral Interview', duration: '30 min', description: 'Focus on past experiences and soft skills' },
  { id: 'technical', title: 'Technical Interview', duration: '45 min', description: 'Problem-solving and technical expertise' },
  { id: 'case-study', title: 'Case Study', duration: '60 min', description: 'Business scenarios and analytical thinking' },
];

export const InterviewSetup = () => {
  const { startSession, isDemoMode, toggleDemo, toggleLowPower, isLowPowerMode } = useInterviewStore();
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<string>('');
  const [selectedType, setSelectedType] = useState<string>('behavioral');
  const [isLoading, setIsLoading] = useState(false);

  const handleStartInterview = async () => {
    setIsLoading(true);
    
    // Add a small delay for smooth transition effect
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const role = jobRoles.find(r => r.id === selectedRole);
    const type = interviewTypes.find(t => t.id === selectedType);
    
    const question = getQuestionForRoleAndType(selectedRole, selectedType);
    startSession(question, role?.title, type?.title);
    
    setIsLoading(false);
  };

  const getQuestionForRoleAndType = (roleId: string, typeId: string): string => {
    const questions = {
      'software-engineer': {
        'behavioral': "Tell me about a time when you had to debug a complex issue in production. How did you approach it?",
        'technical': "Explain how you would design a scalable system to handle 1 million users. What technologies and architectures would you use?",
        'case-study': "A client wants to migrate their legacy system to the cloud. Walk me through your approach and risk mitigation strategy."
      },
      'product-manager': {
        'behavioral': "Describe a situation where you had to prioritize features with limited resources. How did you make the decision?",
        'technical': "How would you decide which metrics to track for a new product feature? What frameworks would you use?",
        'case-study': "Our user engagement has dropped 20% this quarter. How would you investigate and address this issue?"
      },
      'data-scientist': {
        'behavioral': "Tell me about a project where your analysis led to a significant business decision. What was the impact?",
        'technical': "Explain the difference between supervised and unsupervised learning with real-world examples. When would you use each?",
        'case-study': "A retail company wants to predict customer churn. Design an end-to-end ML solution including data pipeline and deployment."
      },
      'ux-designer': {
        'behavioral': "Tell me about a time when user research changed your initial design approach. What did you learn?",
        'technical': "How do you ensure accessibility in your designs? Walk me through your process for creating inclusive user experiences.",
        'case-study': "You're redesigning a mobile app with poor user retention. How would you approach this project from discovery to delivery?"
      },
      'marketing-manager': {
        'behavioral': "Describe a marketing campaign you led that exceeded expectations. What made it successful?",
        'technical': "How do you measure the ROI of different marketing channels? What analytics tools and frameworks do you use?",
        'case-study': "You have a $50K budget to launch a new product in a competitive market. Design your go-to-market strategy."
      },
      'sales-representative': {
        'behavioral': "Tell me about a time when you turned a 'no' into a 'yes'. What techniques did you use to overcome objections?",
        'technical': "Walk me through your sales process from prospecting to closing. How do you qualify leads and manage your pipeline?",
        'case-study': "You're entering a new territory with no existing customers. How would you build your pipeline in the first 90 days?"
      }
    };

    return questions[roleId as keyof typeof questions]?.[typeId as keyof typeof questions['software-engineer']] 
      || "Tell me about yourself and why you're interested in this position.";
  };

  return (
    <div className="min-h-screen bg-gradient-bg flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl p-8 bg-card/50 backdrop-blur border-border/50 animate-in fade-in-0 zoom-in-95 duration-700">
        <div className="text-center mb-8 animate-in fade-in-0 slide-in-from-top-4 duration-500 delay-200">
          <div className="w-16 h-16 bg-gradient-brand rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300 hover:scale-110 hover:shadow-xl">
            <Briefcase className="w-8 h-8 text-white transition-transform duration-300" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2 transition-colors duration-300">Talent Gauge</h1>
          <p className="text-muted-foreground text-lg transition-colors duration-300">
            AI-powered mock interviews with real-time feedback
          </p>
        </div>

        {/* Resume Tools Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {/* Resume Gallery Access */}
          <Card className="p-4 bg-gradient-to-r from-purple-500/10 to-blue-500/10 border-purple-200/50 animate-in fade-in-0 slide-in-from-left-4 duration-500 delay-300">
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <FileText className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-base font-semibold text-foreground mb-2">
                Resume Gallery
              </h3>
              <p className="text-muted-foreground text-xs mb-4">
                Browse 962+ professional resumes across 25+ categories for inspiration.
              </p>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => navigate('/resumes')}
                className="w-full transition-all duration-300 hover:scale-105 hover:shadow-md bg-white/50 backdrop-blur border-purple-200 hover:border-purple-300"
              >
                <FileText className="w-4 h-4 mr-2" />
                Browse Resumes
              </Button>
            </div>
          </Card>

          {/* ATS Analyzer Access */}
          <Card className="p-4 bg-gradient-to-r from-green-500/10 to-emerald-500/10 border-green-200/50 animate-in fade-in-0 slide-in-from-right-4 duration-500 delay-300">
            <div className="text-center">
              <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-base font-semibold text-foreground mb-2">
                ATS Resume Analyzer
              </h3>
              <p className="text-muted-foreground text-xs mb-4">
                Get ATS-style scoring, keyword analysis, and formatting feedback.
              </p>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => navigate('/ats')}
                className="w-full transition-all duration-300 hover:scale-105 hover:shadow-md bg-white/50 backdrop-blur border-green-200 hover:border-green-300"
              >
                <Users className="w-4 h-4 mr-2" />
                Analyze Resume
              </Button>
            </div>
          </Card>
        </div>

        {/* Learning Hub Section - Removed duplicate, using new card below */}

        <div className="space-y-6 animate-in fade-in-0 slide-in-from-bottom-4 duration-500 delay-400">
          {/* Job Role Selection */}
          <div className="group">
            <label className="text-sm font-medium text-foreground mb-3 block transition-colors duration-300 group-hover:text-primary">
              Select Job Role
            </label>
            <Select value={selectedRole} onValueChange={setSelectedRole}>
              <SelectTrigger className="w-full transition-all duration-300 hover:border-primary/50 focus:border-primary hover:shadow-sm">
                <SelectValue placeholder="Choose a role to practice for..." />
              </SelectTrigger>
              <SelectContent className="animate-in fade-in-0 zoom-in-95 duration-200">
                {jobRoles.map((role) => (
                  <SelectItem 
                    key={role.id} 
                    value={role.id}
                    className="transition-colors duration-200 hover:bg-primary/10"
                  >
                    <div className="flex items-center justify-between w-full">
                      <span>{role.title}</span>
                      <Badge variant="outline" className="ml-2 transition-colors duration-200">
                        {role.level}
                      </Badge>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Interview Type Selection */}
          <div className="group">
            <label className="text-sm font-medium text-foreground mb-3 block transition-colors duration-300 group-hover:text-primary">
              Interview Type
            </label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {interviewTypes.map((type, index) => (
                <Card
                  key={type.id}
                  className={`p-4 cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:scale-[1.02] ${
                    selectedType === type.id
                      ? 'bg-primary/10 border-primary shadow-md scale-[1.02]'
                      : 'bg-card/30 border-border/50 hover:border-primary/30'
                  }`}
                  onClick={() => setSelectedType(type.id)}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="text-center">
                    <h3 className="font-semibold text-foreground mb-1 transition-colors duration-300">{type.title}</h3>
                    <Badge variant="outline" className="mb-2 transition-all duration-300">
                      {type.duration}
                    </Badge>
                    <p className="text-xs text-muted-foreground transition-colors duration-300">{type.description}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Settings */}
          <div className="bg-muted/30 rounded-lg p-4 transition-all duration-300 hover:bg-muted/40">
            <h4 className="font-medium text-foreground mb-3 flex items-center gap-2 transition-colors duration-300">
              <Settings className="w-4 h-4 transition-transform duration-300 hover:rotate-45" />
              Session Settings
            </h4>
            <div className="flex flex-wrap gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={toggleDemo}
                className={`transition-all duration-300 hover:scale-105 ${
                  isDemoMode ? 'bg-secondary/20 border-secondary text-secondary-foreground shadow-sm' : 'hover:bg-secondary/10'
                }`}
              >
                {isDemoMode ? '✓ Demo Mode' : 'Enable Demo Mode'}
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={toggleLowPower}
                className={`transition-all duration-300 hover:scale-105 ${
                  isLowPowerMode ? 'bg-warning/20 border-warning text-warning-foreground shadow-sm' : 'hover:bg-warning/10'
                }`}
              >
                {isLowPowerMode ? '⚡ Low Power' : 'High Performance'}
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-2 transition-opacity duration-300 opacity-80 hover:opacity-100">
              Demo mode simulates camera and microphone input for testing.<br/>
              🤖 <strong>NEW:</strong> Real-time AI face detection & emotion analysis available in live mode!
            </p>
          </div>

          {/* Quick Practice Card */}
          <div className="mt-6 p-1 bg-gradient-to-r from-green-500 via-blue-500 to-purple-500 rounded-xl animate-in fade-in-0 slide-in-from-bottom-4 duration-1000 delay-1200">
            <Card className="bg-white/95 backdrop-blur-sm border-0">
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-blue-600 rounded-lg flex items-center justify-center">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Quick Practice Mode</h3>
                    <p className="text-sm text-gray-600">5-minute rapid fire questions</p>
                  </div>
                </div>
                <p className="text-sm text-gray-700 mb-4">
                  Practice common interview questions with time limits. Perfect for daily warm-ups or quick confidence building.
                </p>
                <Button 
                  onClick={() => navigate('/quick-practice')}
                  variant="outline" 
                  className="w-full hover:bg-gradient-to-r hover:from-green-50 hover:to-blue-50 border-green-200"
                >
                  <Zap className="w-4 h-4 mr-2" />
                  Start Quick Practice
                </Button>
              </div>
            </Card>
          </div>

          {/* Interview History Card */}
          <div className="mt-6 p-1 bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 rounded-xl animate-in fade-in-0 slide-in-from-bottom-4 duration-1000 delay-1400">
            <Card className="bg-white/95 backdrop-blur-sm border-0">
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Interview History</h3>
                    <p className="text-sm text-gray-600">Track progress & analytics</p>
                  </div>
                </div>
                <p className="text-sm text-gray-700 mb-4">
                  Review past interviews, track your improvement, and analyze performance trends over time.
                </p>
                <Button 
                  onClick={() => navigate('/history')}
                  variant="outline" 
                  className="w-full hover:bg-gradient-to-r hover:from-orange-50 hover:to-red-50 border-orange-200"
                >
                  <BarChart3 className="w-4 h-4 mr-2" />
                  View History
                </Button>
              </div>
            </Card>
          </div>

          {/* Profile & Settings Card */}
          <div className="mt-6 p-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500 rounded-xl animate-in fade-in-0 slide-in-from-bottom-4 duration-1000 delay-1600">
            <Card className="bg-white/95 backdrop-blur-sm border-0">
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Profile & Settings</h3>
                    <p className="text-sm text-gray-600">Customize your experience</p>
                  </div>
                </div>
                <p className="text-sm text-gray-700 mb-4">
                  Manage your profile, preferences, notifications, and personalize your interview preparation experience.
                </p>
                <Button 
                  onClick={() => navigate('/profile')}
                  variant="outline" 
                  className="w-full hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 border-indigo-200"
                >
                  <User className="w-4 h-4 mr-2" />
                  Manage Profile
                </Button>
              </div>
            </Card>
          </div>

          {/* Start Button */}
          <Button
            onClick={handleStartInterview}
            disabled={!selectedRole || isLoading}
            size="lg"
            className={`w-full bg-gradient-brand hover:shadow-glow text-lg py-6 transition-all duration-500 hover:scale-[1.02] ${
              isLoading ? 'opacity-80 cursor-not-allowed' : ''
            } ${selectedRole ? 'animate-pulse-slow' : ''}`}
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 mr-2 animate-spin rounded-full border-2 border-white/30 border-t-white"></div>
                Preparing Interview...
              </>
            ) : (
              <>
                <Play className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:scale-110" />
                Start Interview Session
              </>
            )}
          </Button>

          {!selectedRole && !isLoading && (
            <div className="text-center animate-in fade-in-0 slide-in-from-bottom-2 duration-300">
              <p className="text-sm text-muted-foreground/70">
                👆 Please select a job role to continue
              </p>
            </div>
          )}

          {/* Privacy Notice */}
          <div className="text-center animate-in fade-in-0 slide-in-from-bottom-4 duration-500 delay-600">
            <p className="text-xs text-muted-foreground transition-opacity duration-300 hover:opacity-80">
              🔒 All analysis happens locally. No video or audio data is transmitted unless explicitly enabled.
            </p>
          </div>
        </div>
      </Card>
      
      <LoadingOverlay 
        isLoading={isLoading} 
        message="Preparing Interview Session" 
      />
    </div>
  );
};