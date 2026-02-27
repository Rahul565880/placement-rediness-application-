import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { History, Trash2, ExternalLink, Calendar, Building2, Briefcase, AlertTriangle } from 'lucide-react';
import { Card, CardContent } from '../components/ui/shadcn-card';
import { getHistory, deleteAnalysis, clearHistory, hasCorruptedEntries } from '../utils/historyManager';
import { type AnalysisResult, getAllSkills } from '../types/analysis';

export const HistoryPage: React.FC = () => {
  const navigate = useNavigate();
  const [history, setHistory] = useState<AnalysisResult[]>([]);
  const [showCorruptedWarning, setShowCorruptedWarning] = useState(false);

  useEffect(() => {
    setHistory(getHistory());
    setShowCorruptedWarning(hasCorruptedEntries());
  }, []);

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    deleteAnalysis(id);
    setHistory(getHistory());
  };

  const handleClearAll = () => {
    if (confirm('Are you sure you want to clear all history?')) {
      clearHistory();
      setHistory([]);
    }
  };

  const formatDate = (isoString: string) => {
    return new Date(isoString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-100';
    if (score >= 60) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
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

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Analysis History</h2>
          <p className="text-gray-600 mt-1">View your past job description analyses.</p>
        </div>
        {history.length > 0 && (
          <button
            onClick={handleClearAll}
            className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors text-sm font-medium"
          >
            Clear All
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center">
            <History className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No History Yet</h3>
            <p className="text-gray-600 mb-6">Analyze job descriptions to build your history.</p>
            <button
              onClick={() => navigate('/analysis')}
              className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-600 transition-colors"
            >
              Start Your First Analysis
            </button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {history.map((item) => (
            <Card
              key={item.id}
              className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => navigate(`/results?id=${item.id}`)}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {item.company || 'Unknown Company'}
                      </h3>
                      <span className="text-gray-400">•</span>
                      <span className="text-gray-600">{item.role || 'Unknown Role'}</span>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {formatDate(item.createdAt)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Building2 className="w-4 h-4" />
                        {[
                          item.extractedSkills.coreCS,
                          item.extractedSkills.languages,
                          item.extractedSkills.web,
                          item.extractedSkills.data,
                          item.extractedSkills.cloud,
                          item.extractedSkills.testing,
                          item.extractedSkills.other,
                        ].filter(arr => arr.length > 0).length} categories
                      </span>
                      <span className="flex items-center gap-1">
                        <Briefcase className="w-4 h-4" />
                        {getAllSkills(item.extractedSkills).length} skills
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    {/* Score Badge */}
                    <div className={`px-4 py-2 rounded-lg font-bold ${getScoreColor(item.finalScore)}`}>
                      {item.finalScore}/100
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/results?id=${item.id}`);
                        }}
                        className="p-2 text-gray-400 hover:text-primary hover:bg-primary-50 rounded-lg transition-colors"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </button>
                      <button
                        onClick={(e) => handleDelete(item.id, e)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
