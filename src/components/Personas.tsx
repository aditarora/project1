import { User, Briefcase, Clock, Target, Heart, Zap } from 'lucide-react';

export default function Personas() {
  const personas = [
    {
      name: 'Priya Sharma',
      age: 24,
      role: 'Final Year Medical Student',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Dedicated student aiming for a top rank in NEET PG to secure admission in her preferred specialty.',
      goals: [
        'Achieve top 500 rank in NEET PG',
        'Complete entire syllabus systematically',
        'Maintain consistent study schedule',
        'Improve weak subjects through targeted practice',
      ],
      frustrations: [
        'Overwhelming amount of content to cover',
        'Difficulty balancing college and preparation',
        'Anxiety about exam performance',
        'Limited time for revision cycles',
      ],
      techSavvy: 85,
      motivation: 90,
      timeAvailable: 'High',
      color: 'emerald',
    },
    {
      name: 'Dr. Rahul Mehta',
      age: 28,
      role: 'Working Junior Doctor',
      image: 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Junior doctor preparing for DNB-CET while managing hospital duties and long shifts.',
      goals: [
        'Clear DNB-CET in second attempt',
        'Study efficiently with limited time',
        'Focus on high-yield topics',
        'Maintain work-life-study balance',
      ],
      frustrations: [
        'Extreme time constraints due to work',
        'Fatigue after long hospital shifts',
        'Difficulty maintaining consistency',
        'Guilt about not studying enough',
      ],
      techSavvy: 70,
      motivation: 75,
      timeAvailable: 'Low',
      color: 'teal',
    },
    {
      name: 'Ananya Reddy',
      age: 25,
      role: 'Gap Year Student',
      image: 'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Taking a gap year after graduation to focus entirely on NEET PG preparation.',
      goals: [
        'Improve rank from previous attempt',
        'Deep understanding of concepts',
        'Complete multiple revision cycles',
        'Regular mock test practice',
      ],
      frustrations: [
        'Pressure from family and peers',
        'Self-doubt from previous failure',
        'Social isolation during preparation',
        'Anxiety about competition',
      ],
      techSavvy: 90,
      motivation: 85,
      timeAvailable: 'Very High',
      color: 'cyan',
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; border: string; text: string; badge: string }> = {
      emerald: {
        bg: 'from-emerald-50 to-emerald-100',
        border: 'border-emerald-200',
        text: 'text-emerald-600',
        badge: 'bg-emerald-100 text-emerald-700',
      },
      teal: {
        bg: 'from-teal-50 to-teal-100',
        border: 'border-teal-200',
        text: 'text-teal-600',
        badge: 'bg-teal-100 text-teal-700',
      },
      cyan: {
        bg: 'from-cyan-50 to-cyan-100',
        border: 'border-cyan-200',
        text: 'text-cyan-600',
        badge: 'bg-cyan-100 text-cyan-700',
      },
    };
    return colors[color];
  };

  return (
    <div className="min-h-screen px-4 py-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">User Personas</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Three distinct user profiles representing the diverse needs and contexts of
            PrepLadder users.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {personas.map((persona) => {
            const colors = getColorClasses(persona.color);
            return (
              <div
                key={persona.name}
                className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className={`h-48 bg-gradient-to-br ${colors.bg} flex items-center justify-center`}>
                  <img
                    src={persona.image}
                    alt={persona.name}
                    className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
                  />
                </div>

                <div className="p-6">
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-slate-900 mb-1">{persona.name}</h3>
                    <p className={`text-sm font-medium ${colors.text}`}>{persona.role}</p>
                    <p className="text-sm text-slate-500">Age: {persona.age}</p>
                  </div>

                  <p className="text-slate-600 mb-6 text-sm leading-relaxed">{persona.bio}</p>

                  <div className="space-y-4 mb-6">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Target size={16} className={colors.text} />
                        <h4 className="font-semibold text-slate-900 text-sm">Goals</h4>
                      </div>
                      <ul className="space-y-1">
                        {persona.goals.map((goal, index) => (
                          <li key={index} className="text-xs text-slate-600 pl-4">
                            • {goal}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Zap size={16} className="text-red-500" />
                        <h4 className="font-semibold text-slate-900 text-sm">Frustrations</h4>
                      </div>
                      <ul className="space-y-1">
                        {persona.frustrations.map((frustration, index) => (
                          <li key={index} className="text-xs text-slate-600 pl-4">
                            • {frustration}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-4 border-t border-slate-100">
                    <div className="text-center">
                      <div className="text-xs text-slate-500 mb-1">Tech Savvy</div>
                      <div className={`text-lg font-bold ${colors.text}`}>{persona.techSavvy}%</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xs text-slate-500 mb-1">Motivation</div>
                      <div className={`text-lg font-bold ${colors.text}`}>{persona.motivation}%</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xs text-slate-500 mb-1">Time</div>
                      <div className={`text-xs font-semibold ${colors.badge} px-2 py-1 rounded-full`}>
                        {persona.timeAvailable}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
