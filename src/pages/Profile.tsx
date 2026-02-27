import { User, Mail, Award, Calendar } from 'lucide-react';

const achievements = [
  { name: 'First Steps', description: 'Completed first practice problem', date: 'Jan 15, 2026' },
  { name: 'Week Warrior', description: 'Practiced 7 days in a row', date: 'Jan 22, 2026' },
  { name: 'Problem Solver', description: 'Solved 50 problems', date: 'Feb 1, 2026' },
  { name: 'Interview Ready', description: 'Completed 5 mock interviews', date: 'Feb 10, 2026' },
];

export const Profile: React.FC = () => {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Profile</h2>
        <p className="text-gray-600 mt-1">Manage your account and view achievements.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm text-center">
            <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="w-12 h-12 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900">John Doe</h3>
            <p className="text-gray-500">Computer Science Student</p>
            <div className="mt-6 space-y-3 text-left">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Mail className="w-4 h-4" />
                <span>john.doe@example.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <Calendar className="w-4 h-4" />
                <span>Joined January 2026</span>
              </div>
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="lg:col-span-2">
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <Award className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-semibold text-gray-900">Achievements</h3>
            </div>
            <div className="space-y-4">
              {achievements.map((achievement) => (
                <div
                  key={achievement.name}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                >
                  <div>
                    <h4 className="font-medium text-gray-900">{achievement.name}</h4>
                    <p className="text-sm text-gray-500">{achievement.description}</p>
                  </div>
                  <span className="text-xs text-gray-400">{achievement.date}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
