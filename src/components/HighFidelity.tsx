import { Smartphone, Check, Sparkles } from 'lucide-react';
import { useState } from 'react';

export default function HighFidelity() {
  const [selectedScreen, setSelectedScreen] = useState(0);

  const screens = [
    {
      title: 'Redesigned Onboarding',
      improvements: [
        'Step-by-step guided flow reduces cognitive load',
        'Progress indicator shows completion percentage',
        'Personalized recommendations based on input',
        'Clear value proposition highlighted',
        'Mobile-friendly layout with larger touch targets',
      ],
      screenContent: (
        <div className="space-y-6">
          <div className="text-center mb-4">
            <div className="text-sm font-semibold text-teal-600 mb-2">Step 1 of 3</div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '33%' }} />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold text-slate-900">What's your target exam?</h3>
            <p className="text-sm text-slate-600">This helps us personalize your learning path</p>

            <div className="space-y-3">
              {['NEET PG', 'DNB-CET', 'FMGE', 'AIIMS'].map((exam) => (
                <button
                  key={exam}
                  className="w-full text-left p-4 border-2 border-slate-200 rounded-lg hover:border-emerald-500 hover:bg-emerald-50 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-slate-900">{exam}</span>
                    <div className="w-5 h-5 border-2 border-slate-300 rounded-full" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          <button className="w-full bg-emerald-500 text-white py-3 rounded-lg font-semibold hover:bg-emerald-600 transition-colors">
            Next
          </button>
        </div>
      ),
    },
    {
      title: 'Redesigned Dashboard',
      improvements: [
        'Clear visual hierarchy with key metrics at top',
        'Prominent "Continue Studying" action',
        'Smart AI suggestions for next topics',
        'Reduced content clutter with smart filtering',
        'Motivational progress tracking with milestones',
      ],
      screenContent: (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-lg p-6">
            <div className="text-sm opacity-90 mb-2">Overall Progress</div>
            <div className="text-3xl font-bold mb-2">62%</div>
            <div className="flex justify-between text-sm">
              <span>145 hours studied</span>
              <span>28 days remaining</span>
            </div>
          </div>

          <button className="w-full bg-emerald-500 text-white py-4 rounded-lg font-semibold hover:bg-emerald-600 flex items-center justify-center gap-2 transition-colors">
            <Sparkles size={20} />
            Continue Studying
          </button>

          <div>
            <h3 className="font-semibold text-slate-900 mb-3">AI Recommended for You</h3>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-slate-900">Pathology - Inflammation</span>
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">15 min video</span>
              </div>
              <p className="text-sm text-slate-600">Based on your study pattern and weaker areas</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {['Anatomy', 'Physiology', 'Pathology'].map((subject) => (
              <div key={subject} className="bg-slate-100 rounded-lg p-3 text-center">
                <div className="text-lg font-bold text-slate-900">75%</div>
                <div className="text-xs text-slate-600 mt-1">{subject}</div>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      title: 'Redesigned Study Session',
      improvements: [
        'Time-based micro-learning modules',
        'Clear progress visualization',
        'Quick navigation between resources',
        'Built-in motivation system',
        'Pause/resume functionality highlighted',
      ],
      screenContent: (
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Cardiovascular System - Hypertension</h3>
            <p className="text-sm text-slate-600">Part of your morning study plan</p>
          </div>

          <div className="bg-slate-900 text-white rounded-lg p-6 space-y-4">
            <div className="text-center">
              <div className="text-sm opacity-75 mb-2">Time Remaining</div>
              <div className="text-4xl font-bold">8:45</div>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-3">
              <div className="bg-emerald-500 h-3 rounded-full" style={{ width: '65%' }} />
            </div>
            <div className="flex gap-2">
              <button className="flex-1 bg-emerald-500 py-3 rounded-lg font-semibold hover:bg-emerald-600">
                ► Play
              </button>
              <button className="flex-1 bg-slate-700 py-3 rounded-lg font-semibold hover:bg-slate-600">
                Pause
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <button className="p-3 bg-emerald-100 text-emerald-700 rounded-lg font-medium hover:bg-emerald-200">
              Notes
            </button>
            <button className="p-3 bg-slate-100 text-slate-700 rounded-lg font-medium hover:bg-slate-200">
              Key Points
            </button>
            <button className="p-3 bg-slate-100 text-slate-700 rounded-lg font-medium hover:bg-slate-200">
              Q&A
            </button>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3">
            <Check size={20} className="text-green-600" />
            <div>
              <div className="font-semibold text-green-900">Great consistency!</div>
              <p className="text-sm text-green-700">You've studied 5 days in a row</p>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: 'Redesigned Analytics',
      improvements: [
        'Actionable insights instead of raw metrics',
        'Clear improvement trends highlighted',
        'Personalized recommendations',
        'Comparison with milestones',
        'Visual performance indicators',
      ],
      screenContent: (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-emerald-50 rounded-lg p-4 border border-emerald-200">
              <div className="text-sm text-emerald-600 font-semibold mb-1">Current Score</div>
              <div className="text-3xl font-bold text-emerald-700">72%</div>
              <div className="text-xs text-emerald-600 mt-2">↑ 7% from last week</div>
            </div>
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <div className="text-sm text-blue-600 font-semibold mb-1">Estimated Rank</div>
              <div className="text-3xl font-bold text-blue-700">850</div>
              <div className="text-xs text-blue-600 mt-2">Target: Top 500</div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900 mb-3">Performance by Subject</h4>
            <div className="space-y-3">
              {[
                { name: 'Anatomy', score: 78, trend: '↑' },
                { name: 'Pathology', score: 65, trend: '↓' },
                { name: 'Pharmacology', score: 82, trend: '↑' },
              ].map((subject) => (
                <div key={subject.name} className="space-y-1">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-medium text-slate-900">{subject.name}</span>
                    <span className={subject.trend === '↑' ? 'text-green-600' : 'text-red-600'}>
                      {subject.score}% {subject.trend}
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className="bg-emerald-500 h-2 rounded-full"
                      style={{ width: `${subject.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <div className="font-semibold text-amber-900 mb-2">Focus Area This Week</div>
            <p className="text-sm text-amber-800">
              Your pathology score dipped. Try 30 min daily focus on digestive system topics.
            </p>
          </div>
        </div>
      ),
    },
  ];

  const currentScreen = screens[selectedScreen];

  return (
    <div className="min-h-screen px-4 py-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">High-Fidelity Redesigns</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Modern, user-centered interface designs addressing identified pain points
          </p>
        </div>

        <div className="mb-8">
          <div className="flex justify-center gap-2 flex-wrap">
            {screens.map((screen, index) => (
              <button
                key={screen.title}
                onClick={() => setSelectedScreen(index)}
                className={`px-4 py-2 rounded-lg font-medium transition-all text-sm ${
                  selectedScreen === index
                    ? 'bg-emerald-500 text-white shadow-md'
                    : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
                }`}
              >
                {screen.title.split(' ')[1]}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
          <div className="grid md:grid-cols-3 gap-8 p-8">
            <div className="md:col-span-2">
              <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-8 border border-slate-200 min-h-96">
                <div className="max-w-sm mx-auto bg-white rounded-2xl shadow-lg overflow-hidden border border-slate-300">
                  <div className="bg-gradient-to-r from-slate-900 to-slate-800 h-8 rounded-t-2xl flex items-center px-4">
                    <div className="flex gap-1">
                      <div className="w-3 h-3 rounded-full bg-red-400" />
                      <div className="w-3 h-3 rounded-full bg-yellow-400" />
                      <div className="w-3 h-3 rounded-full bg-green-400" />
                    </div>
                  </div>

                  <div className="p-6">{currentScreen.screenContent}</div>
                </div>
              </div>
            </div>

            <div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{currentScreen.title}</h3>

                <div>
                  <h4 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                    <Sparkles size={20} className="text-emerald-500" />
                    Key Improvements
                  </h4>
                  <ul className="space-y-3">
                    {currentScreen.improvements.map((improvement, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <Check size={18} className="text-emerald-500 mt-1 flex-shrink-0" />
                        <span className="text-sm text-slate-700">{improvement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-8 border border-emerald-200">
          <h3 className="text-2xl font-bold text-slate-900 mb-4">Design Principles Applied</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold text-slate-900 mb-2">User-Centered</h4>
              <p className="text-slate-700 text-sm">
                Designs prioritize user needs identified through research and personas.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-2">Progressive Disclosure</h4>
              <p className="text-slate-700 text-sm">
                Information revealed step-by-step to avoid overwhelm and improve focus.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-2">Actionable Insights</h4>
              <p className="text-slate-700 text-sm">
                Data presented with clear recommendations for next steps.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
