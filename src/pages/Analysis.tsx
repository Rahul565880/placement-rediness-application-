import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Briefcase, Building2, FileText, Sparkles, AlertTriangle } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/shadcn-card';
import { analyzeJobDescription } from '../utils/historyManager';

// Minimum JD length for analysis
const MIN_JD_LENGTH = 50;
const RECOMMENDED_JD_LENGTH = 200;

export const Analysis: React.FC = () => {
  const navigate = useNavigate();
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [jdText, setJdText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showWarning, setShowWarning] = useState(false);

  const handleJdChange = (value: string) => {
    setJdText(value);
    // Show warning if JD is between 50 and 200 characters
    setShowWarning(value.length >= MIN_JD_LENGTH && value.length < RECOMMENDED_JD_LENGTH);
  };

  const handleAnalyze = async () => {
    // JD is required - must be at least MIN_JD_LENGTH characters
    if (!jdText.trim() || jdText.trim().length < MIN_JD_LENGTH) return;

    setIsAnalyzing(true);
    
    // Small delay for UX
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const result = analyzeJobDescription({ company, role, jdText });
    
    setIsAnalyzing(false);
    navigate(`/results?id=${result.id}`);
  };

  const isValid = jdText.trim().length >= MIN_JD_LENGTH;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Job Description Analysis</h2>
        <p className="text-gray-600 mt-2">
          Paste a job description to extract skills, generate a preparation plan, and assess your readiness.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            Analyze New Position
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Company & Role */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <Building2 className="w-4 h-4" />
                Company Name
              </label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g., Google, Microsoft"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <Briefcase className="w-4 h-4" />
                Role / Position
              </label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g., Software Engineer"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
              />
            </div>
          </div>

          {/* JD Text */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Job Description
              <span className="text-red-500">*</span>
            </label>
            <textarea
              value={jdText}
              onChange={(e) => handleJdChange(e.target.value)}
              placeholder="Paste the full job description here... Include requirements, skills needed, and responsibilities for best results."
              rows={12}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all resize-none ${
                showWarning ? 'border-amber-400 bg-amber-50' : 'border-gray-300'
              }`}
            />
            
            {/* Character count and warning */}
            <div className="flex items-center justify-between">
              <p className={`text-xs ${
                jdText.length < MIN_JD_LENGTH 
                  ? 'text-red-500' 
                  : showWarning 
                    ? 'text-amber-600' 
                    : 'text-gray-500'
              }`}>
                {jdText.length} characters • Minimum {MIN_JD_LENGTH} required
              </p>
              
              {showWarning && (
                <p className="text-xs text-amber-600 flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" />
                  Short JD may affect analysis quality
                </p>
              )}
            </div>
            
            {/* Calm warning for short JD */}
            {showWarning && (
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mt-2">
                <p className="text-sm text-amber-800 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>
                    This JD is too short to analyze deeply. Paste full JD for better output.
                  </span>
                </p>
              </div>
            )}
          </div>

          {/* Analyze Button */}
          <button
            onClick={handleAnalyze}
            disabled={!isValid || isAnalyzing}
            className={`w-full py-3 px-6 rounded-lg font-semibold text-white transition-all ${
              isValid && !isAnalyzing
                ? 'bg-primary hover:bg-primary-600 shadow-lg hover:shadow-xl'
                : 'bg-gray-300 cursor-not-allowed'
            }`}
          >
            {isAnalyzing ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Analyzing...
              </span>
            ) : (
              'Analyze Job Description'
            )}
          </button>
        </CardContent>
      </Card>

      {/* Tips */}
      <div className="bg-primary-50 border border-primary-200 rounded-xl p-6">
        <h3 className="font-semibold text-primary-900 mb-3">Tips for Best Results</h3>
        <ul className="space-y-2 text-sm text-primary-800">
          <li>• Include the full job description for accurate skill extraction</li>
          <li>• Mention specific technologies (React, Python, AWS, etc.)</li>
          <li>• Longer JDs (&gt;800 chars) give better readiness scores</li>
          <li>• Add company and role for personalized recommendations</li>
        </ul>
      </div>
    </div>
  );
};
