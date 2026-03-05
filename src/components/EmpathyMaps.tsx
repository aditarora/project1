import { Eye, Ear, MessageCircle, Heart } from 'lucide-react';
import { useState } from 'react';

export default function EmpathyMaps() {
  const [selectedPersona, setSelectedPersona] = useState(0);

  const empathyData = [
    {
      name: 'Priya Sharma',
      color: 'emerald',
      says: [
        '"I need to finish all subjects before the exam"',
        '"I wish there were more hours in the day"',
        '"Video lectures help me understand better"',
        '"Mock tests make me anxious but they\'re necessary"',
      ],
      thinks: [
        'Will I be able to cover everything?',
        'My friends are ahead of me',
        'I need to improve my speed',
        'What if I don\'t get my preferred specialty?',
      ],
      does: [
        'Studies 8-10 hours daily',
        'Takes detailed notes from videos',
        'Attempts mock tests weekly',
        'Discusses doubts in study groups',
        'Tracks progress on dashboard',
      ],
      feels: [
        'Overwhelmed by vast syllabus',
        'Motivated by progress graphs',
        'Stressed during mock tests',
        'Confident after completing topics',
        'Anxious about time management',
      ],
    },
    {
      name: 'Dr. Rahul Mehta',
      color: 'teal',
      says: [
        '"I can only study late at night after work"',
        '"I need quick revision notes"',
        '"I can\'t watch full lectures anymore"',
        '"Mobile app is my savior during breaks"',
      ],
      thinks: [
        'How do others manage work and study?',
        'Should I quit my job to prepare?',
        'Am I too old for this?',
        'I\'m falling behind every day',
      ],
      does: [
        'Studies 2-3 hours after shifts',
        'Uses mobile app during commute',
        'Focuses on previous year questions',
        'Skips to important topics',
        'Studies on weekends intensively',
      ],
      feels: [
        'Guilty about not studying enough',
        'Exhausted from work pressure',
        'Frustrated with time constraints',
        'Grateful for mobile accessibility',
        'Determined despite challenges',
      ],
    },
    {
      name: 'Ananya Reddy',
      color: 'cyan',
      says: [
        '"I have time for multiple revisions"',
        '"I want to understand concepts deeply"',
        '"Community discussions help a lot"',
        '"I compare my progress with toppers"',
      ],
      thinks: [
        'I can\'t fail again this time',
        'What are others doing differently?',
        'Am I studying smartly enough?',
        'My family is counting on me',
      ],
      does: [
        'Studies 12+ hours daily',
        'Makes comprehensive notes',
        'Participates in forums actively',
        'Takes multiple mock tests',
        'Analyzes mistakes thoroughly',
      ],
      feels: [
        'Pressured by expectations',
        'Lonely during preparation',
        'Doubtful about abilities',
        'Determined to succeed',
        'Engaged by community support',
      ],
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; border: string }> = {
      emerald: {
        bg: 'bg-emerald-100',
        text: 'text-emerald-700',
        border: 'border-emerald-300',
      },
      teal: {
        bg: 'bg-teal-100',
        text: 'text-teal-700',
        border: 'border-teal-300',
      },
      cyan: {
        bg: 'bg-cyan-100',
        text: 'text-cyan-700',
        border: 'border-cyan-300',
      },
    };
    return colors[color];
  };

  const currentPersona = empathyData[selectedPersona];
  const colors = getColorClasses(currentPersona.color);

  return (
    <div className="min-h-screen px-4 py-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Empathy Maps</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto mb-8">
            Understanding what users say, think, do, and feel while using PrepLadder.
          </p>

          <div className="flex justify-center gap-4 flex-wrap">
            {empathyData.map((persona, index) => (
              <button
                key={persona.name}
                onClick={() => setSelectedPersona(index)}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  selectedPersona === index
                    ? `${getColorClasses(persona.color).bg} ${getColorClasses(persona.color).text} shadow-md`
                    : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
                }`}
              >
                {persona.name}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 border border-slate-200">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-slate-900">{currentPersona.name}</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className={`${colors.bg} ${colors.border} border-2 rounded-xl p-6`}>
              <div className="flex items-center gap-3 mb-4">
                <div className={`${colors.bg} p-2 rounded-lg border ${colors.border}`}>
                  <MessageCircle size={24} className={colors.text} />
                </div>
                <h4 className={`text-lg font-bold ${colors.text}`}>SAYS</h4>
              </div>
              <ul className="space-y-2">
                {currentPersona.says.map((item, index) => (
                  <li key={index} className="text-sm text-slate-700 bg-white p-3 rounded-lg">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className={`${colors.bg} ${colors.border} border-2 rounded-xl p-6`}>
              <div className="flex items-center gap-3 mb-4">
                <div className={`${colors.bg} p-2 rounded-lg border ${colors.border}`}>
                  <Eye size={24} className={colors.text} />
                </div>
                <h4 className={`text-lg font-bold ${colors.text}`}>THINKS</h4>
              </div>
              <ul className="space-y-2">
                {currentPersona.thinks.map((item, index) => (
                  <li key={index} className="text-sm text-slate-700 bg-white p-3 rounded-lg">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className={`${colors.bg} ${colors.border} border-2 rounded-xl p-6`}>
              <div className="flex items-center gap-3 mb-4">
                <div className={`${colors.bg} p-2 rounded-lg border ${colors.border}`}>
                  <Ear size={24} className={colors.text} />
                </div>
                <h4 className={`text-lg font-bold ${colors.text}`}>DOES</h4>
              </div>
              <ul className="space-y-2">
                {currentPersona.does.map((item, index) => (
                  <li key={index} className="text-sm text-slate-700 bg-white p-3 rounded-lg">
                    • {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className={`${colors.bg} ${colors.border} border-2 rounded-xl p-6`}>
              <div className="flex items-center gap-3 mb-4">
                <div className={`${colors.bg} p-2 rounded-lg border ${colors.border}`}>
                  <Heart size={24} className={colors.text} />
                </div>
                <h4 className={`text-lg font-bold ${colors.text}`}>FEELS</h4>
              </div>
              <ul className="space-y-2">
                {currentPersona.feels.map((item, index) => (
                  <li key={index} className="text-sm text-slate-700 bg-white p-3 rounded-lg">
                    • {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
