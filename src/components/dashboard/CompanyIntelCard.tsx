import { Building2, Users, Briefcase, Info } from 'lucide-react';
import { type CompanyIntel } from '../../types/analysis';

interface CompanyIntelCardProps {
  intel: CompanyIntel;
}

export const CompanyIntelCard: React.FC<CompanyIntelCardProps> = ({ intel }) => {
  const getSizeColor = (size: string) => {
    switch (size) {
      case 'startup':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'mid':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'enterprise':
        return 'bg-purple-100 text-purple-700 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="space-y-4">
      {/* Company Header */}
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-xl font-bold text-gray-900">{intel.name}</h3>
          <p className="text-sm text-gray-500 mt-1">{intel.industry}</p>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-sm font-medium border ${getSizeColor(intel.size)}`}
        >
          {intel.sizeLabel}
        </span>
      </div>

      {/* Company Details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
          <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
            <Building2 className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-xs text-gray-500">Industry</p>
            <p className="text-sm font-medium text-gray-900">{intel.industry}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
          <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
            <Users className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-xs text-gray-500">Company Size</p>
            <p className="text-sm font-medium text-gray-900">{intel.sizeLabel}</p>
          </div>
        </div>
      </div>

      {/* Hiring Focus */}
      <div className="bg-primary-50 border border-primary-100 rounded-lg p-4">
        <div className="flex items-center gap-2 mb-2">
          <Briefcase className="w-4 h-4 text-primary" />
          <h4 className="font-semibold text-primary-900">Typical Hiring Focus</h4>
        </div>
        <p className="text-sm text-primary-800 leading-relaxed">
          {intel.hiringFocus}
        </p>
      </div>

      {/* Demo Mode Note */}
      <div className="flex items-center gap-2 text-xs text-gray-400">
        <Info className="w-3 h-3" />
        <span>Demo Mode: Company intel generated heuristically.</span>
      </div>
    </div>
  );
};
