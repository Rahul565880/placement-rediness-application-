import { useState } from 'react';
import { BookOpen, Code, Brain, Database, ArrowRight, CheckCircle } from 'lucide-react';

interface Category {
  id: string;
  title: string;
  icon: typeof Database;
  count: number;
  difficulty: 'Mixed' | 'Advanced' | 'Intermediate' | 'Beginner';
  progress: number;
}

const categories: Category[] = [
  { id: '1', title: 'Data Structures', icon: Database, count: 45, difficulty: 'Mixed', progress: 30 },
  { id: '2', title: 'Algorithms', icon: Brain, count: 60, difficulty: 'Mixed', progress: 15 },
  { id: '3', title: 'System Design', icon: Code, count: 25, difficulty: 'Advanced', progress: 0 },
  { id: '4', title: 'SQL & Databases', icon: BookOpen, count: 30, difficulty: 'Intermediate', progress: 45 },
];

export const Practice: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const handleCategoryClick = (id: string, title: string) => {
    setSelectedCategory(id);
    
    // Simulate opening practice problems
    setTimeout(() => {
      alert(`Opening ${title} practice problems...\n\nThis would show a list of ${categories.find(c => c.id === id)?.count} practice problems.`);
      setSelectedCategory(null);
    }, 200);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner':
        return 'bg-green-100 text-green-700';
      case 'Intermediate':
        return 'bg-blue-100 text-blue-700';
      case 'Advanced':
        return 'bg-purple-100 text-purple-700';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Practice</h2>
        <p className="text-gray-600 mt-1">Choose a category to start practicing.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {categories.map((category) => {
          const Icon = category.icon;
          const isSelected = selectedCategory === category.id;
          
          return (
            <button
              key={category.id}
              onClick={() => handleCategoryClick(category.id, category.title)}
              disabled={isSelected}
              className={`bg-white p-6 rounded-xl border text-left transition-all ${
                isSelected 
                  ? 'border-primary-400 shadow-lg ring-2 ring-primary-200' 
                  : 'border-gray-200 shadow-sm hover:border-primary-300 hover:shadow-md'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center transition-colors ${
                  isSelected ? 'bg-primary-200' : 'bg-primary-100'
                }`}>
                  <Icon className={`w-6 h-6 ${isSelected ? 'text-primary-700' : 'text-primary'}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">{category.title}</h3>
                    <ArrowRight className={`w-5 h-5 text-gray-400 transition-all ${
                      isSelected ? 'translate-x-1 text-primary' : ''
                    }`} />
                  </div>
                  <p className="text-sm text-gray-500 mt-1">{category.count} problems</p>
                  
                  {/* Progress bar */}
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-gray-500">Progress</span>
                      <span className="text-gray-700 font-medium">{category.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-500"
                        style={{ width: `${category.progress}%` }}
                      />
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 mt-3">
                    <span className={`px-3 py-1 text-xs font-medium rounded-full ${getDifficultyColor(category.difficulty)}`}>
                      {category.difficulty}
                    </span>
                    {category.progress > 0 && (
                      <span className="flex items-center gap-1 text-xs text-green-600">
                        <CheckCircle className="w-3 h-3" />
                        Started
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Summary Stats */}
      <div className="bg-primary-50 border border-primary-200 rounded-xl p-6">
        <h3 className="font-semibold text-primary-900 mb-2">Practice Stats</h3>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-primary-700">
              {categories.reduce((acc, c) => acc + c.count, 0)}
            </p>
            <p className="text-sm text-primary-600">Total Problems</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-primary-700">
              {categories.filter(c => c.progress > 0).length}
            </p>
            <p className="text-sm text-primary-600">Started</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-primary-700">
              {Math.round(categories.reduce((acc, c) => acc + c.progress, 0) / categories.length)}%
            </p>
            <p className="text-sm text-primary-600">Avg Progress</p>
          </div>
        </div>
      </div>
    </div>
  );
};
