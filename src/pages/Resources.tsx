import { useState } from 'react';
import { Library, FileText, Video, ExternalLink, Download, Building2, Search, ArrowLeft } from 'lucide-react';

interface Resource {
  id: string;
  title: string;
  type: string;
  icon: typeof FileText;
  category: string;
  description: string;
}

interface ResourceDetail {
  overview: string;
  highlights: string[];
  actionLabel: string;
}

const resources: Resource[] = [
  { 
    id: '1',
    title: 'Interview Preparation Guide', 
    type: 'PDF', 
    icon: FileText, 
    category: 'Guide',
    description: 'Comprehensive guide covering all aspects of interview preparation including technical and behavioral rounds.'
  },
  { 
    id: '2',
    title: 'System Design Primer', 
    type: 'Article', 
    icon: Library, 
    category: 'Reading',
    description: 'Learn the fundamentals of system design with real-world examples and case studies.'
  },
  { 
    id: '3',
    title: 'Behavioral Interview Tips', 
    type: 'Video', 
    icon: Video, 
    category: 'Video',
    description: 'Expert tips on how to ace behavioral interviews using the STAR method.'
  },
  { 
    id: '4',
    title: 'Resume Templates', 
    type: 'PDF', 
    icon: FileText, 
    category: 'Template',
    description: 'Professional resume templates tailored for freshers and experienced professionals.'
  },
  { 
    id: '5',
    title: 'Company Research Database', 
    type: 'Link', 
    icon: ExternalLink, 
    category: 'Resource',
    description: 'Detailed information about top companies including interview processes and culture.'
  },
  { 
    id: '6',
    title: 'Salary Negotiation Guide', 
    type: 'Article', 
    icon: Library, 
    category: 'Reading',
    description: 'Strategies and scripts for effective salary negotiation.'
  },
];

const resourceDetails: Record<string, ResourceDetail> = {
  '1': {
    overview: 'A step-by-step interview preparation plan covering DSA, project discussions, and HR rounds.',
    highlights: [
      '30-day preparation roadmap',
      'Top technical interview question patterns',
      'Behavioral round structure with STAR examples',
      'Mock interview checklist for final revision',
    ],
    actionLabel: 'Start Interview Plan',
  },
  '2': {
    overview: 'A beginner-friendly system design starter that explains scalability, tradeoffs, and architecture basics.',
    highlights: [
      'Core concepts: load balancing, caching, databases',
      'How to design end-to-end interview answers',
      'Common mistakes and how to avoid them',
      'Practice prompts for popular design questions',
    ],
    actionLabel: 'Read Primer',
  },
  '3': {
    overview: 'Video-based guidance for cracking behavioral interviews with confidence and clear storytelling.',
    highlights: [
      'STAR method breakdown',
      'How to frame impact with metrics',
      'Answering conflict and failure questions',
      'Body language and communication tips',
    ],
    actionLabel: 'Watch Tips',
  },
  '6': {
    overview: 'Practical salary negotiation guidance to help you discuss compensation professionally.',
    highlights: [
      'When and how to discuss compensation',
      'Scripts for common recruiter scenarios',
      'Negotiation do’s and don’ts for freshers',
      'How to evaluate total compensation packages',
    ],
    actionLabel: 'Open Negotiation Guide',
  },
};

// Resume Templates Data
const resumeTemplates = [
  { 
    id: 'rt1', 
    name: 'Fresher Software Engineer', 
    format: 'ATS-Friendly',
    description: 'Clean, single-column template optimized for applicant tracking systems.',
    sections: ['Contact Info', 'Education', 'Skills', 'Projects', 'Certifications']
  },
  { 
    id: 'rt2', 
    name: 'Full Stack Developer', 
    format: 'Modern',
    description: 'Two-column layout highlighting technical skills and project experience.',
    sections: ['Summary', 'Technical Skills', 'Experience', 'Projects', 'Education']
  },
  { 
    id: 'rt3', 
    name: 'Data Scientist', 
    format: 'Professional',
    description: 'Emphasis on data projects, publications, and technical expertise.',
    sections: ['Profile', 'Skills', 'Projects', 'Publications', 'Education']
  },
  { 
    id: 'rt4', 
    name: 'Product Manager', 
    format: 'Executive',
    description: 'Leadership-focused template with metrics and achievements.',
    sections: ['Summary', 'Experience', 'Key Achievements', 'Skills', 'Education']
  },
];

// Company Database Data
const companyDatabase = [
  {
    id: 'c1',
    name: 'Google',
    industry: 'Technology',
    size: 'Enterprise',
    hiringProcess: '5 Rounds: Online Assessment → Phone Screen → Technical (2x) → System Design → Hiring Committee',
    focusAreas: ['DSA', 'System Design', 'Behavioral (Googliness)'],
    avgPackage: '25-60 LPA',
    workCulture: 'Innovation-driven, collaborative, work-life balance',
  },
  {
    id: 'c2',
    name: 'Amazon',
    industry: 'E-commerce/Cloud',
    size: 'Enterprise',
    hiringProcess: '5 Rounds: Online Test → Technical (2x) → Bar Raiser → HR',
    focusAreas: ['DSA', 'OOP', 'Leadership Principles'],
    avgPackage: '20-50 LPA',
    workCulture: 'Customer-obsessed, fast-paced, ownership-driven',
  },
  {
    id: 'c3',
    name: 'Microsoft',
    industry: 'Technology',
    size: 'Enterprise',
    hiringProcess: '4-5 Rounds: Online → Technical (2-3x) → AA (As Appropriate) → HR',
    focusAreas: ['DSA', 'Problem Solving', 'Culture Fit'],
    avgPackage: '20-45 LPA',
    workCulture: 'Growth mindset, inclusive, work-life balance',
  },
  {
    id: 'c4',
    name: 'Infosys',
    industry: 'IT Services',
    size: 'Enterprise',
    hiringProcess: '3 Rounds: Online Test → Technical Interview → HR',
    focusAreas: ['Aptitude', 'Basic Programming', 'Communication'],
    avgPackage: '3.6-8 LPA',
    workCulture: 'Process-oriented, training-focused, stable',
  },
  {
    id: 'c5',
    name: 'Zerodha',
    industry: 'Fintech',
    size: 'Mid-size',
    hiringProcess: '3-4 Rounds: Coding Test → Technical → Culture Fit → Founder Interview',
    focusAreas: ['Practical Coding', 'Problem Solving', 'Ownership'],
    avgPackage: '15-40 LPA',
    workCulture: 'Flat hierarchy, minimal meetings, high autonomy',
  },
  {
    id: 'c6',
    name: 'Freshworks',
    industry: 'SaaS',
    size: 'Mid-size',
    hiringProcess: '4 Rounds: Online → Technical (2x) → Managerial → HR',
    focusAreas: ['DSA', 'Product Thinking', 'Communication'],
    avgPackage: '12-35 LPA',
    workCulture: 'Product-driven, innovative, fast-growing',
  },
];

export const Resources: React.FC = () => {
  const [selectedResource, setSelectedResource] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleResourceClick = (id: string) => {
    setSelectedResource(id);
  };

  const handleClose = () => {
    setSelectedResource(null);
    setSearchQuery('');
  };

  const handleDownload = (templateName: string) => {
    alert(`Downloading ${templateName}...\n\nIn a real app, this would download the template file.`);
  };

  const filteredCompanies = companyDatabase.filter(company => 
    company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    company.industry.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const activeResource = resources.find((resource) => resource.id === selectedResource);

  // Render Generic Resource Detail View
  if (
    selectedResource &&
    selectedResource !== '4' &&
    selectedResource !== '5' &&
    activeResource
  ) {
    const Icon = activeResource.icon;
    const detail = resourceDetails[selectedResource];

    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{activeResource.title}</h2>
            <p className="text-gray-600 mt-1">{activeResource.category}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
              <Icon className="w-6 h-6 text-primary" />
            </div>
            <div>
              <span className="inline-block px-3 py-1 text-xs font-medium bg-gray-100 text-gray-600 rounded-full mb-2">
                {activeResource.type}
              </span>
              <p className="text-gray-700">{detail.overview}</p>
            </div>
          </div>

          <div className="mb-6">
            <p className="text-sm font-semibold text-gray-800 mb-3">What you will get:</p>
            <ul className="space-y-2">
              {detail.highlights.map((item) => (
                <li key={item} className="text-sm text-gray-600 flex items-start gap-2">
                  <span className="mt-1 inline-block w-1.5 h-1.5 rounded-full bg-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            onClick={() => alert(`${activeResource.title}\n\nThis section is now interactive. You can replace this with a real file/link action.`)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-600 transition-colors"
          >
            <Download className="w-4 h-4" />
            {detail.actionLabel}
          </button>
        </div>
      </div>
    );
  }

  // Render Resume Templates View
  if (selectedResource === '4') {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Resume Templates</h2>
            <p className="text-gray-600 mt-1">Professional templates for every role.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {resumeTemplates.map((template) => (
            <div key={template.id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <span className="px-3 py-1 text-xs font-medium bg-primary-100 text-primary-700 rounded-full">
                  {template.format}
                </span>
              </div>
              
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{template.name}</h3>
              <p className="text-sm text-gray-600 mb-4">{template.description}</p>
              
              <div className="mb-4">
                <p className="text-xs font-medium text-gray-500 mb-2">Sections:</p>
                <div className="flex flex-wrap gap-2">
                  {template.sections.map((section) => (
                    <span key={section} className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded">
                      {section}
                    </span>
                  ))}
                </div>
              </div>
              
              <button 
                onClick={() => handleDownload(template.name)}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-600 transition-colors"
              >
                <Download className="w-4 h-4" />
                Download Template
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Render Company Research Database View
  if (selectedResource === '5') {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <button 
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Company Research Database</h2>
            <p className="text-gray-600 mt-1">Detailed insights into top companies.</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search companies or industries..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
          />
        </div>

        {/* Company Cards */}
        <div className="space-y-4">
          {filteredCompanies.map((company) => (
            <div key={company.id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{company.name}</h3>
                    <p className="text-sm text-gray-500">{company.industry} • {company.size}</p>
                  </div>
                </div>
                <span className="px-3 py-1 text-sm font-medium bg-green-100 text-green-700 rounded-full">
                  {company.avgPackage}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-medium text-gray-700 mb-1">Hiring Process:</p>
                  <p className="text-gray-600">{company.hiringProcess}</p>
                </div>
                <div>
                  <p className="font-medium text-gray-700 mb-1">Focus Areas:</p>
                  <div className="flex flex-wrap gap-2">
                    {company.focusAreas.map((area) => (
                      <span key={area} className="px-2 py-1 bg-primary-50 text-primary-700 rounded text-xs">
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="md:col-span-2">
                  <p className="font-medium text-gray-700 mb-1">Work Culture:</p>
                  <p className="text-gray-600">{company.workCulture}</p>
                </div>
              </div>
            </div>
          ))}
          
          {filteredCompanies.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              <Building2 className="w-12 h-12 mx-auto mb-4 opacity-30" />
              <p>No companies found matching your search.</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Default Resources Grid View
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Resources</h2>
        <p className="text-gray-600 mt-1">Curated materials to help you succeed.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {resources.map((resource) => {
          const Icon = resource.icon;
          return (
            <button
              key={resource.id}
              onClick={() => handleResourceClick(resource.id)}
              className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:border-primary-300 hover:shadow-md transition-all text-left"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-600 rounded">
                  {resource.type}
                </span>
              </div>
              <h3 className="text-base font-semibold text-gray-900 mb-1">{resource.title}</h3>
              <p className="text-sm text-gray-500 mb-2">{resource.category}</p>
              <p className="text-xs text-gray-400">{resource.description}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
};
