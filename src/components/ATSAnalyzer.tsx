import React, { useState, useEffect, useCallback } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Upload, FileText, Rocket, Sparkles, Download, Loader2, AlertTriangle, Wand2, CheckCircle2 } from 'lucide-react';

interface Keyword { keyword: string; weight: number }

interface ImprovementTip { title: string; description: string; action: string }

interface ScoreBreakdown {
  keywordMatch: number;
  actionVerbs: number;
  formatting: number;
  length: number;
  overall: number;
}

export const ATSAnalyzer: React.FC = () => {
  const [roles, setRoles] = useState<string[]>([]);
  const [selectedRole, setSelectedRole] = useState('Software Engineer');
  const [keywords, setKeywords] = useState<Keyword[]>([]);
  const [actionVerbs, setActionVerbs] = useState<string[]>([]);
  const [resumeText, setResumeText] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [score, setScore] = useState<ScoreBreakdown | null>(null);
  const [improvements, setImprovements] = useState<ImprovementTip[]>([]);
  const [loading, setLoading] = useState(false);
  const [analysisTime, setAnalysisTime] = useState<number | null>(null);

  useEffect(() => {
    loadMeta();
  }, []);

  useEffect(() => {
    if (selectedRole) loadKeywords(selectedRole);
  }, [selectedRole]);

  const loadMeta = async () => {
    try {
  const rolesRes = await fetch('/data/ats/roles.json');
      const rolesJson = await rolesRes.json();
      setRoles(rolesJson.roles || []);
  const verbsRes = await fetch('/data/ats/action_verbs.json');
      setActionVerbs(await verbsRes.json());
    } catch (e) {
      console.error('Failed loading ATS meta', e);
    }
  };

  const loadKeywords = async (role: string) => {
    try {
      const filename = role.toLowerCase().replace(/ /g,'_');
  const res = await fetch(`/data/ats/keywords_${filename}.json`);
      const json = await res.json();
      setKeywords(json);
    } catch (e) {
      console.warn('No keyword file for role', role);
      setKeywords([]);
    }
  };

  const handleFileUpload = async (file: File) => {
    const text = await file.text();
    setResumeText(prev => prev ? prev + '\n\n' + text : text);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files?.length) {
      Array.from(e.dataTransfer.files).forEach(f => handleFileUpload(f));
    }
  };

  const prevent = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    if (e.type === 'dragleave') setDragActive(false);
  };

  const analyze = useCallback(() => {
    if (!resumeText.trim()) return;
    setLoading(true);
    const start = performance.now();
    setTimeout(() => {
      const textLower = resumeText.toLowerCase();
      // Keyword coverage
      let matchedWeight = 0;
      let totalWeight = 0;
      const missing: Keyword[] = [];
      keywords.forEach(k => {
        totalWeight += k.weight;
        if (textLower.includes(k.keyword.toLowerCase())) matchedWeight += k.weight; else missing.push(k);
      });
      const keywordMatch = totalWeight ? (matchedWeight / totalWeight) * 100 : 0;
      // Action verbs
      let verbsCount = 0;
      actionVerbs.forEach(v => { if (textLower.includes(v.toLowerCase())) verbsCount++; });
      const actionVerbsScore = Math.min(100, (verbsCount / 12) * 100);
      // Formatting heuristics
      const lines = resumeText.split(/\n+/);
      const bulletLike = lines.filter(l => /^[-*•]/.test(l.trim())).length;
      const avgLineLen = lines.reduce((a,l)=>a+l.length,0)/(lines.length||1);
      let formatting = 50;
      if (bulletLike > 5) formatting += 20;
      if (avgLineLen < 120) formatting += 15;
      if (/education/i.test(resumeText)) formatting += 5;
      if (/experience/i.test(resumeText)) formatting += 5;
      if (/projects?/i.test(resumeText)) formatting += 5;
      formatting = Math.min(formatting,100);
      // Length
      const words = resumeText.split(/\s+/).filter(Boolean).length;
      let lengthScore = 50;
      if (words >= 350) lengthScore += 20;
      if (words >= 500) lengthScore += 15;
      if (words <= 900) lengthScore += 10; // penalize overly long
      lengthScore = Math.min(lengthScore,100);
      const overall = Math.round((keywordMatch*0.45)+(actionVerbsScore*0.15)+(formatting*0.2)+(lengthScore*0.2));
      const scoreObj: ScoreBreakdown = {
        keywordMatch: Math.round(keywordMatch),
        actionVerbs: Math.round(actionVerbsScore),
        formatting: Math.round(formatting),
        length: Math.round(lengthScore),
        overall
      };
      const tips: ImprovementTip[] = [];
      if (keywordMatch < 80 && missing.length) {
        tips.push({
          title: 'Add Missing Keywords',
            description: 'Consider incorporating role-relevant terms naturally into experience bullet points.',
            action: missing.slice(0,8).map(m=>m.keyword).join(', ')
        });
      }
      if (actionVerbsScore < 70) {
        tips.push({
          title: 'Strengthen Impact Verbs',
          description: 'Start bullets with strong action verbs to convey ownership and results.',
          action: actionVerbs.slice(0,6).join(', ')
        });
      }
      if (formatting < 80) {
        tips.push({
          title: 'Improve Formatting Structure',
          description: 'Use concise bullet points, consistent tense, and section headings.',
          action: 'Add sections: Experience, Projects, Education, Skills'
        });
      }
      if (lengthScore < 70) {
        tips.push({
          title: 'Adjust Resume Length',
          description: 'Balance detail and brevity. Aim 450-700 words for mid-level roles.',
          action: 'Trim redundancy or add quantified achievements'
        });
      }
      if (!/\d+%|\d+\$|\b\d+k\b|\b\d+\b/.test(resumeText)) {
        tips.push({
          title: 'Add Quantifiable Achievements',
          description: 'Quantitative outcomes improve ATS and recruiter perception.',
          action: 'Add metrics: % improvement, time saved, revenue impact'
        });
      }
      setScore(scoreObj);
      setImprovements(tips);
      setAnalysisTime(performance.now()-start);
      setLoading(false);
    }, 400); // simulate processing
  }, [resumeText, keywords, actionVerbs]);

  const downloadReport = () => {
    if (!score) return;
    const blob = new Blob([JSON.stringify({score, improvements, role: selectedRole, timestamp: new Date().toISOString()}, null, 2)], {type:'application/json'});
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'ats_report.json';
    a.click();
  };

  return (
    <div className="min-h-screen bg-gradient-bg p-4">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3"><Sparkles className="w-8 h-8 text-primary"/>ATS Resume Analyzer</h1>
            <p className="text-muted-foreground">Upload or paste your resume to evaluate ATS readiness for a target role.</p>
          </div>
          {score && (
            <Card className="p-4 flex items-center gap-4 bg-card/60 backdrop-blur">
              <div>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">Overall Score</p>
                <p className="text-3xl font-bold">{score.overall}</p>
              </div>
              <div className="w-24">
                <Progress value={score.overall} />
              </div>
              <Button variant="outline" size="sm" onClick={downloadReport}><Download className="w-4 h-4 mr-1"/>Report</Button>
            </Card>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6 bg-card/60 backdrop-blur">
              <div className="flex flex-col md:flex-row gap-4 mb-4">
                <div className="flex-1">
                  <label className="text-sm font-medium">Target Role</label>
                  <Select value={selectedRole} onValueChange={setSelectedRole}>
                    <SelectTrigger className="mt-1"><SelectValue placeholder="Select role"/></SelectTrigger>
                    <SelectContent>
                      {roles.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex-1">
                  <label className="text-sm font-medium">Paste Resume Text</label>
                  <Textarea rows={6} value={resumeText} onChange={e=>setResumeText(e.target.value)} placeholder="Paste your resume text here..." className="mt-1 resize-none" />
                </div>
              </div>

              <div 
                onDrop={onDrop}
                onDragEnter={prevent}
                onDragOver={prevent}
                onDragLeave={prevent}
                className={`border-2 border-dashed rounded-md p-6 text-center transition-all ${dragActive? 'border-primary bg-primary/5':'border-border bg-muted/20'}`}
              >
                <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground"/>
                <p className="text-sm mb-2">Drag & drop resume file (.txt / .md) or <span className="font-medium">paste above</span></p>
                <Input type="file" accept=".txt,.md,.json" onChange={e=> e.target.files && handleFileUpload(e.target.files[0])} />
              </div>

              <div className="flex justify-end mt-4 gap-2">
                <Button variant="outline" disabled={!resumeText} onClick={()=>{setResumeText(''); setScore(null); setImprovements([]);}}>Reset</Button>
                <Button onClick={analyze} disabled={!resumeText || loading} className="gap-2">
                  {loading ? <Loader2 className="w-4 h-4 animate-spin"/> : <Rocket className="w-4 h-4"/>}
                  Analyze Resume
                </Button>
              </div>
              {analysisTime && <p className="text-xs text-muted-foreground mt-2">Analysis time: {(analysisTime/1000).toFixed(2)}s</p>}
            </Card>

            {score && (
              <Card className="p-6 space-y-4 bg-card/60 backdrop-blur">
                <h2 className="text-lg font-semibold flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-green-500"/>Score Breakdown</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {([
                    ['Keyword Match', score.keywordMatch],
                    ['Action Verbs', score.actionVerbs],
                    ['Formatting', score.formatting],
                    ['Content Length', score.length]
                  ] as const).map(([label,val]) => (
                    <div key={label} className="space-y-2">
                      <div className="flex items-center justify-between text-sm"><span>{label}</span><span className="font-medium">{val}</span></div>
                      <Progress value={val} />
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {improvements.length > 0 && (
              <Card className="p-6 space-y-4 bg-amber-50/70 dark:bg-amber-900/10 border-amber-300/40">
                <h2 className="text-lg font-semibold flex items-center gap-2 text-amber-700 dark:text-amber-300"><AlertTriangle className="w-5 h-5"/>Improvement Suggestions</h2>
                <div className="grid gap-4">
                  {improvements.map((tip,i)=>(
                    <div key={i} className="p-4 rounded-md bg-white/60 dark:bg-background/60 border border-amber-200/40 dark:border-amber-600/30">
                      <h3 className="font-medium flex items-center gap-2"><Wand2 className="w-4 h-4 text-amber-600"/>{tip.title}</h3>
                      <p className="text-xs text-muted-foreground mt-1 mb-2">{tip.description}</p>
                      <Badge variant="outline" className="text-xs bg-amber-100 dark:bg-amber-800/40 border-amber-300/40 dark:border-amber-600/40">{tip.action}</Badge>
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>

          <div className="space-y-6">
            <Card className="p-6 bg-card/60 backdrop-blur">
              <h2 className="font-semibold mb-4 flex items-center gap-2"><FileText className="w-5 h-5"/>Role Keywords</h2>
              <ScrollArea className="h-72 pr-2">
                <div className="space-y-2">
                  {keywords.map(k => (
                    <div key={k.keyword} className="flex items-center justify-between text-sm px-3 py-2 rounded-md bg-muted/40">
                      <span>{k.keyword}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-primary" style={{width: `${Math.round(k.weight*100)}%`}}/>
                        </div>
                        <span className="text-[10px] text-muted-foreground">{Math.round(k.weight*100)}</span>
                      </div>
                    </div>
                  ))}
                  {keywords.length === 0 && <p className="text-xs text-muted-foreground">No keyword data for this role yet.</p>}
                </div>
              </ScrollArea>
            </Card>

            <Card className="p-6 bg-card/60 backdrop-blur">
              <h2 className="font-semibold mb-3">Action Verbs</h2>
              <div className="flex flex-wrap gap-2">
                {actionVerbs.slice(0,20).map(v => <Badge key={v} variant="secondary" className="text-xs">{v}</Badge>)}
              </div>
            </Card>

            <Card className="p-6 bg-card/60 backdrop-blur">
              <h2 className="font-semibold mb-3">Scoring Model</h2>
              <ul className="text-xs space-y-1 text-muted-foreground">
                <li><strong>Overall</strong> = Keywords(45%) + Verbs(15%) + Formatting(20%) + Length(20%)</li>
                <li>Heuristic, on-device only (no upload)</li>
                <li>Use suggestions to raise score above 85</li>
                <li>Future: PDF parsing & dynamic role models</li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ATSAnalyzer;
