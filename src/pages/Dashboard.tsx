import { useNavigate } from 'react-router-dom';
import { ArrowRight, Target, TrendingUp, Calendar, BookOpen } from 'lucide-react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from '../components/ui/shadcn-card';
import {
  OverallReadiness,
  SkillBreakdown,
  ContinuePractice,
  WeeklyGoals,
  UpcomingAssessments,
} from '../components/dashboard';

const weeklyDays = [
  { day: 'Mon', active: true },
  { day: 'Tue', active: true },
  { day: 'Wed', active: false },
  { day: 'Thu', active: true },
  { day: 'Fri', active: true },
  { day: 'Sat', active: false },
  { day: 'Sun', active: false },
];

const upcomingAssessments = [
  { id: '1', title: 'DSA Mock Test', date: 'Tomorrow', time: '10:00 AM' },
  { id: '2', title: 'System Design Review', date: 'Wed', time: '2:00 PM' },
  { id: '3', title: 'HR Interview Prep', date: 'Friday', time: '11:00 AM' },
];

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
          <p className="text-gray-600 mt-1">Track your placement readiness and progress.</p>
        </div>
        <button
          onClick={() => navigate('/analysis')}
          className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-600 transition-colors flex items-center gap-2"
        >
          <Target className="w-4 h-4" />
          New Analysis
        </button>
      </div>

      {/* Quick Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <button 
          onClick={() => navigate('/practice')}
          className="bg-white p-4 rounded-xl border border-gray-200 hover:border-primary-300 hover:shadow-md transition-all text-left"
        >
          <div className="flex items-center gap-2 text-primary mb-1">
            <BookOpen className="w-4 h-4" />
            <span className="text-sm font-medium">Practice</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">160</p>
          <p className="text-xs text-gray-500">Problems available</p>
        </button>
        
        <button 
          onClick={() => navigate('/assessments')}
          className="bg-white p-4 rounded-xl border border-gray-200 hover:border-primary-300 hover:shadow-md transition-all text-left"
        >
          <div className="flex items-center gap-2 text-primary mb-1">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm font-medium">Assessments</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">4</p>
          <p className="text-xs text-gray-500">Available now</p>
        </button>
        
        <button 
          onClick={() => navigate('/history')}
          className="bg-white p-4 rounded-xl border border-gray-200 hover:border-primary-300 hover:shadow-md transition-all text-left"
        >
          <div className="flex items-center gap-2 text-primary mb-1">
            <Calendar className="w-4 h-4" />
            <span className="text-sm font-medium">Analyses</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">View</p>
          <p className="text-xs text-gray-500">Past JD analyses</p>
        </button>
        
        <button 
          onClick={() => navigate('/resources')}
          className="bg-white p-4 rounded-xl border border-gray-200 hover:border-primary-300 hover:shadow-md transition-all text-left"
        >
          <div className="flex items-center gap-2 text-primary mb-1">
            <BookOpen className="w-4 h-4" />
            <span className="text-sm font-medium">Resources</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">6</p>
          <p className="text-xs text-gray-500">Guides & templates</p>
        </button>
      </div>

      {/* 2-Column Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Overall Readiness */}
        <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => navigate('/history')}>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Overall Readiness</CardTitle>
            <ArrowRight className="w-5 h-5 text-gray-400" />
          </CardHeader>
          <CardContent>
            <OverallReadiness score={72} />
          </CardContent>
        </Card>

        {/* Skill Breakdown */}
        <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => navigate('/practice')}>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Skill Breakdown</CardTitle>
            <ArrowRight className="w-5 h-5 text-gray-400" />
          </CardHeader>
          <CardContent>
            <SkillBreakdown />
          </CardContent>
        </Card>

        {/* Continue Practice */}
        <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => navigate('/practice')}>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Continue Practice</CardTitle>
            <ArrowRight className="w-5 h-5 text-gray-400" />
          </CardHeader>
          <CardContent>
            <ContinuePractice topic="Dynamic Programming" completed={3} total={10} />
          </CardContent>
        </Card>

        {/* Weekly Goals */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle>Weekly Goals</CardTitle>
          </CardHeader>
          <CardContent>
            <WeeklyGoals solved={12} target={20} days={weeklyDays} />
          </CardContent>
        </Card>

        {/* Upcoming Assessments - Full width on mobile, spans both columns on larger screens */}
        <Card 
          className="lg:col-span-2 hover:shadow-md transition-shadow cursor-pointer" 
          onClick={() => navigate('/assessments')}
        >
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Upcoming Assessments</CardTitle>
            <ArrowRight className="w-5 h-5 text-gray-400" />
          </CardHeader>
          <CardContent>
            <UpcomingAssessments assessments={upcomingAssessments} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
