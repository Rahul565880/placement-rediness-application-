import { useEffect, useState, useCallback } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, CheckCircle, Calendar, HelpCircle, Target, Tag, Copy, Download, Check, AlertTriangle } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/shadcn-card';
import { OverallReadiness, SkillTag, ActionNext, CompanyIntelCard, RoundMappingTimeline } from '../components/dashboard';
import { getAnalysisById, getHistory, updateSkillConfidence, hasCorruptedEntries } from '../utils/historyManager';
import { type AnalysisResult, getAllSkills } from '../types/analysis';
import {
  copyToClipboard,
  generatePlanText,
  generateChecklistText,
  generateQuestionsText,
  downloadAsTxt,
} from '../utils/exportUtils';

export const Results: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [copiedSection, setCopiedSection] = useState<string | null>(null);
  const [showCorruptedWarning, setShowCorruptedWarning] = useState(false);

  useEffect(() => {
    const id = searchParams.get('id');
    
    // Check for corrupted entries
    setShowCorruptedWarning(hasCorruptedEntries());
    
    if (id) {
      const analysis = getAnalysisById(id);
      if (analysis) {
        setResult(analysis);
      }
    } else {
      // Show latest analysis if no ID provided
      const history = getHistory();
      if (history.length > 0) {
        setResult(history[0]);
      }
    }
    setLoading(false);
  }, [searchParams]);

  const handleSkillToggle = useCallback((skill: string) => {
    if (!result) return;
    
    const currentConfidence = result.skillConfidenceMap[skill] || 'practice';
    const newConfidence = currentConfidence === 'know' ? 'practice' : 'know';
    
    const updated = updateSkillConfidence(result.id, skill, newConfidence);
    if (updated) {
      setResult(updated);
    }
  }, [result]);

  const handleCopy = async (section: string, generator: () => string) => {
    try {
      await copyToClipboard(generator());
      setCopiedSection(section);
      setTimeout(() => setCopiedSection(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleDownload = () => {
    if (result) {
      downloadAsTxt(result);
    }
  };

  const getWeakSkills = () => {
    if (!result) return [];
    const allSkills = getAllSkills(result.extractedSkills);
    return allSkills.filter(
      (skill) => result.skillConfidenceMap[skill] === 'practice'
    );
  };

  // Get all skills as array for display
  const getSkillsForDisplay = () => {
    if (!result) return [];
    return [
      { name: 'Core CS', skills: result.extractedSkills.coreCS },
      { name: 'Languages', skills: result.extractedSkills.languages },
      { name: 'Web', skills: result.extractedSkills.web },
      { name: 'Data', skills: result.extractedSkills.data },
      { name: 'Cloud/DevOps', skills: result.extractedSkills.cloud },
      { name: 'Testing', skills: result.extractedSkills.testing },
      { name: 'Other', skills: result.extractedSkills.other },
    ].filter(cat => cat.skills.length > 0);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="text-center py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">No Analysis Found</h2>
        <p className="text-gray-600 mb-6">Analyze a job description to see results here.</p>
        <button
          onClick={() => navigate('/analysis')}
          className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-600 transition-colors"
        >
          Start Analysis
        </button>
      </div>
    );
  }

  const formatDate = (isoString: string) => {
    return new Date(isoString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="space-y-6">
      {/* Corrupted Entry Warning */}
      {showCorruptedWarning && (
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <p className="text-sm text-amber-800 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <span>
              One saved entry couldn't be loaded. Create a new analysis.
            </span>
          </p>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            {result.company || 'Unknown Company'} - {result.role || 'Unknown Role'}
          </h2>
          <p className="text-sm text-gray-500">Analyzed on {formatDate(result.createdAt)}</p>
        </div>
      </div>

      {/* Company Intel */}
      {result.companyIntel && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              Company Intelligence
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CompanyIntelCard intel={result.companyIntel} />
          </CardContent>
        </Card>
      )}

      {/* Round Mapping */}
      {result.roundMapping && result.roundMapping.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              Interview Process Mapping
            </CardTitle>
          </CardHeader>
          <CardContent>
            <RoundMappingTimeline mapping={result.roundMapping} />
          </CardContent>
        </Card>
      )}

      {/* Readiness Score */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5 text-primary" />
            Overall Readiness
          </CardTitle>
        </CardHeader>
        <CardContent>
          <OverallReadiness score={result.finalScore} />
          <div className="mt-4 text-xs text-gray-500 text-center">
            Base Score: {result.baseScore} | Final Score: {result.finalScore}
            {result.updatedAt !== result.createdAt && (
              <span> | Last updated: {formatDate(result.updatedAt)}</span>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Extracted Skills */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Tag className="w-5 h-5 text-primary" />
            Key Skills Extracted
            <span className="text-sm font-normal text-gray-500 ml-2">
              (Click to toggle your confidence)
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {getSkillsForDisplay().map((category) => (
              <div key={category.name}>
                <h4 className="text-sm font-medium text-gray-700 mb-2">{category.name}</h4>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <SkillTag
                      key={skill}
                      skill={skill}
                      confidence={result.skillConfidenceMap[skill] || 'practice'}
                      onToggle={handleSkillToggle}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Round-wise Checklist */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-primary" />
            Round-wise Preparation Checklist
          </CardTitle>
          <button
            onClick={() => handleCopy('checklist', () => generateChecklistText(result))}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-primary bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors"
          >
            {copiedSection === 'checklist' ? (
              <>
                <Check className="w-4 h-4" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy Checklist
              </>
            )}
          </button>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {result.checklist.map((round, idx) => (
              <div key={idx} className="border-l-4 border-primary pl-4">
                <h4 className="font-semibold text-gray-900 mb-2">{round.roundTitle}</h4>
                <ul className="space-y-2">
                  {round.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="text-primary mt-0.5">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 7-Day Plan */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            7-Day Preparation Plan
          </CardTitle>
          <div className="flex gap-2">
            <button
              onClick={() => handleCopy('plan', () => generatePlanText(result))}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-primary bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors"
            >
              {copiedSection === 'plan' ? (
                <>
                  <Check className="w-4 h-4" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy Plan
                </>
              )}
            </button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {result.plan7Days.map((day) => (
              <div
                key={day.day}
                id={`day-${day.day}`}
                className="bg-gray-50 rounded-lg p-4 border border-gray-200"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {day.day}
                  </span>
                  <h4 className="font-semibold text-gray-900">{day.focus}</h4>
                </div>
                <ul className="space-y-1">
                  {day.tasks.map((task, idx) => (
                    <li key={idx} className="text-xs text-gray-600 flex items-start gap-1">
                      <span className="text-primary">-</span>
                      {task}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Interview Questions */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-primary" />
            Likely Interview Questions
          </CardTitle>
          <button
            onClick={() => handleCopy('questions', () => generateQuestionsText(result))}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-primary bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors"
          >
            {copiedSection === 'questions' ? (
              <>
                <Check className="w-4 h-4" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy Questions
              </>
            )}
          </button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {result.questions.map((question, idx) => (
              <div
                key={idx}
                className="p-3 bg-gray-50 rounded-lg border border-gray-200 text-sm text-gray-700"
              >
                <span className="text-primary font-medium mr-2">{idx + 1}.</span>
                {question}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Export All */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="w-5 h-5 text-primary" />
            Export Complete Report
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-600 mb-4">
            Download a complete TXT file containing all sections: skills, checklist, 7-day plan, and interview questions.
          </p>
          <button
            onClick={handleDownload}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white font-medium rounded-lg hover:bg-primary-600 transition-colors"
          >
            <Download className="w-4 h-4" />
            Download as TXT
          </button>
        </CardContent>
      </Card>

      {/* Action Next */}
      <ActionNext
        weakSkills={getWeakSkills()}
        onStartDayOne={() => {
          const dayOneElement = document.getElementById('day-1');
          if (dayOneElement) {
            dayOneElement.scrollIntoView({ behavior: 'smooth' });
          }
        }}
      />
    </div>
  );
};
