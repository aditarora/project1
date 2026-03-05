import { Lightbulb, TrendingUp, Users, Zap, CheckCircle, ArrowRight } from 'lucide-react';

export default function Insights() {
  const keyFindings = [
    {
      title: 'Time Constraint Challenge',
      description:
        'Working professionals struggle significantly with time management, requiring quick-access features and mobile-first experiences.',
      impact: 'High',
      color: 'red',
    },
    {
      title: 'Overwhelming Content',
      description:
        'First-time users feel lost with vast content libraries. Clear guidance and personalized learning paths are essential.',
      impact: 'High',
      color: 'red',
    },
    {
      title: 'Motivation Fluctuation',
      description:
        'Users experience regular motivation drops, especially after poor performance in mock tests.',
      impact: 'Medium',
      color: 'yellow',
    },
    {
      title: 'Community Value',
      description:
        'Students highly value peer interactions, discussion forums, and shared experiences for sustained motivation.',
      impact: 'Medium',
      color: 'yellow',
    },
  ];

  const recommendations = [
    {
      title: 'Smart Onboarding Flow',
      description:
        'Implement an intelligent onboarding that asks about user context, available study time, and target exam to provide personalized recommendations.',
      priority: 'High',
      icon: Users,
    },
    {
      title: 'Adaptive Learning Paths',
      description:
        'Create time-based study plans that adapt to user availability, automatically adjusting content based on progress and schedule.',
      priority: 'High',
      icon: TrendingUp,
    },
    {
      title: 'Quick Wins Feature',
      description:
        'Introduce micro-learning modules for busy professionals - 5-10 minute focused sessions that can be completed during breaks.',
      priority: 'High',
      icon: Zap,
    },
    {
      title: 'Motivation System',
      description:
        'Build a comprehensive motivation system with progress celebrations, achievement badges, and positive reinforcement after setbacks.',
      priority: 'Medium',
      icon: CheckCircle,
    },
    {
      title: 'Enhanced Community Features',
      description:
        'Strengthen peer-to-peer learning with study groups, mentor matching, and collaborative goal tracking.',
      priority: 'Medium',
      icon: Users,
    },
    {
      title: 'Performance Analytics Redesign',
      description:
        'Transform analytics from just showing scores to providing actionable insights, improvement suggestions, and realistic milestone tracking.',
      priority: 'Medium',
      icon: TrendingUp,
    },
  ];

  const getImpactColor = (impact: string) => {
    switch (impact.toLowerCase()) {
      case 'high':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      default:
        return 'bg-green-100 text-green-700 border-green-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'high':
        return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'medium':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="min-h-screen px-4 py-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Insights & Recommendations</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Key findings from our research and actionable recommendations to improve user experience.
          </p>
        </div>

        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-gradient-to-br from-amber-400 to-orange-500 p-3 rounded-lg">
              <Lightbulb size={28} className="text-white" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900">Key Findings</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {keyFindings.map((finding, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start mb-3">
                  <h4 className="text-lg font-semibold text-slate-900">{finding.title}</h4>
                  <span
                    className={`text-xs px-3 py-1 rounded-full border ${getImpactColor(finding.impact)}`}
                  >
                    {finding.impact} Impact
                  </span>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed">{finding.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-3 rounded-lg">
              <TrendingUp size={28} className="text-white" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900">Recommendations</h3>
          </div>

          <div className="space-y-4">
            {recommendations.map((rec, index) => {
              const Icon = rec.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition-all hover:border-emerald-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="bg-emerald-100 p-3 rounded-lg flex-shrink-0">
                      <Icon size={24} className="text-emerald-600" />
                    </div>
                    <div className="flex-grow">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="text-lg font-semibold text-slate-900">{rec.title}</h4>
                        <span
                          className={`text-xs px-3 py-1 rounded-full border ${getPriorityColor(rec.priority)}`}
                        >
                          {rec.priority} Priority
                        </span>
                      </div>
                      <p className="text-slate-600 text-sm leading-relaxed">{rec.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-4">Next Steps</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <ArrowRight size={20} className="mt-1 flex-shrink-0" />
              <p>
                <strong>Validate Findings:</strong> Conduct usability testing with real users to
                validate these insights and prioritize recommendations.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <ArrowRight size={20} className="mt-1 flex-shrink-0" />
              <p>
                <strong>Prototype Solutions:</strong> Create interactive prototypes for high-priority
                recommendations and gather user feedback.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <ArrowRight size={20} className="mt-1 flex-shrink-0" />
              <p>
                <strong>Measure Impact:</strong> Define clear metrics to track the success of
                implemented changes on user satisfaction and retention.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <ArrowRight size={20} className="mt-1 flex-shrink-0" />
              <p>
                <strong>Iterate Continuously:</strong> Establish regular user research cadence to
                continuously improve the platform based on evolving user needs.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-slate-600">
            This case study demonstrates the importance of understanding diverse user needs and
            contexts in creating effective educational technology solutions.
          </p>
        </div>
      </div>
    </div>
  );
}
