import { Smartphone, Monitor, AlertCircle } from 'lucide-react';

export default function LowFidelity() {
  const wireframes = [
    {
      title: 'Onboarding - Current State Issues',
      description: 'Problems identified in current onboarding flow',
      issues: [
        'Dense form with too many fields at once',
        'No clear indication of progress',
        'Unclear value proposition',
        'No personalization options',
        'Overwhelming content library presentation',
      ],
      wireframe: `
        ┌─────────────────────────────┐
        │  PrepLadder Signup          │
        ├─────────────────────────────┤
        │                             │
        │  [Name]                     │
        │  [Email]                    │
        │  [Password]                 │
        │  [Target Exam]              │
        │  [Study Hours/Week]         │
        │  [Subject Level]            │
        │  [Preferred Format]         │
        │                             │
        │  [  SIGNUP  ]               │
        │                             │
        └─────────────────────────────┘
      `,
    },
    {
      title: 'Dashboard - Current State Issues',
      description: 'Problems with current dashboard layout',
      issues: [
        'Information overload',
        'No clear call-to-action',
        'Poor visual hierarchy',
        'Difficult to find what to study next',
        'Statistics hard to understand',
      ],
      wireframe: `
        ┌──────────────────────────────────┐
        │ Dashboard - Courses             │
        ├──────────────────────────────────┤
        │ [Progress] [Stats] [Notes]      │
        ├──────────────────────────────────┤
        │ Anatomy          Chemistry        │
        │ [████████░░]     [██████░░░░]    │
        │                                  │
        │ Physiology       Pathology        │
        │ [███░░░░░░]      [█░░░░░░░░]     │
        │                                  │
        │ [List of 20+ courses...]         │
        │                                  │
        └──────────────────────────────────┘
      `,
    },
    {
      title: 'Study Session - Current State Issues',
      description: 'Problems with study flow',
      issues: [
        'No time-based guidance',
        'Difficult to jump between resources',
        'Poor motivation tracking',
        'Unclear progress measurement',
        'No quick-win suggestions',
      ],
      wireframe: `
        ┌──────────────────────────────┐
        │ Video Lecture - Anatomy      │
        ├──────────────────────────────┤
        │ ┌──────────────────────────┐ │
        │ │     [Video Player]       │ │
        │ │     [████████░░ 65%]     │ │
        │ │                          │ │
        │ │  ► [Notes] [Questions]   │ │
        │ └──────────────────────────┘ │
        │                              │
        │ [  More Lectures Below...]   │
        │ [  Long List]               │
        │ [  Overwhelming]            │
        │                              │
        └──────────────────────────────┘
      `,
    },
    {
      title: 'Analytics - Current State Issues',
      description: 'Problems with current analytics view',
      issues: [
        'Too many metrics, no insights',
        'No comparison data',
        'Hard to understand improvement areas',
        'No actionable recommendations',
        'Confusing visualizations',
      ],
      wireframe: `
        ┌──────────────────────────────┐
        │ Analytics Dashboard          │
        ├──────────────────────────────┤
        │ Score: 65%    Rank: 1200     │
        │ Time Spent: 120h  Tests: 25  │
        │ Avg: 62%  Best: 78%          │
        │                              │
        │ [Graph] [Table] [Stats]      │
        │                              │
        │ ┌──────────┐  ┌──────────┐  │
        │ │ Subject  │  │ Topics   │  │
        │ │ Scores   │  │ Covered  │  │
        │ │ [data]   │  │ [data]   │  │
        │ └──────────┘  └──────────┘  │
        │                              │
        └──────────────────────────────┘
      `,
    },
  ];

  return (
    <div className="min-h-screen px-4 py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Low-Fidelity Wireframes</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Current state issues and problem areas identified through user research
          </p>
        </div>

        <div className="space-y-8">
          {wireframes.map((item, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden">
              <div className="grid md:grid-cols-2 gap-8 p-8">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <AlertCircle size={24} className="text-red-500" />
                    <h3 className="text-2xl font-bold text-slate-900">{item.title}</h3>
                  </div>
                  <p className="text-slate-600 mb-6">{item.description}</p>

                  <div>
                    <h4 className="font-semibold text-slate-900 mb-3">Issues Identified:</h4>
                    <ul className="space-y-2">
                      {item.issues.map((issue, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span className="text-red-500 mt-1">✗</span>
                          <span className="text-slate-700">{issue}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="bg-slate-900 rounded-lg p-6 font-mono text-xs text-slate-100 overflow-x-auto">
                  <pre className="whitespace-pre-wrap break-words leading-relaxed">{item.wireframe}</pre>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-yellow-50 border border-yellow-200 rounded-xl p-6">
          <h3 className="font-semibold text-slate-900 mb-2">Wireframe Summary</h3>
          <p className="text-slate-700">
            These low-fidelity wireframes represent the current state of PrepLadder with identified
            pain points. The main issues cluster around information overload, unclear navigation, and
            lack of personalization. These insights drive the high-fidelity redesign.
          </p>
        </div>
      </div>
    </div>
  );
}
