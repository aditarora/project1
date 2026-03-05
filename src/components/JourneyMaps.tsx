import { Smile, Meh, Frown, TrendingUp, AlertCircle } from 'lucide-react';
import { useState } from 'react';

export default function JourneyMaps() {
  const [selectedJourney, setSelectedJourney] = useState(0);

  const journeys = [
    {
      title: 'First Time User Onboarding Journey',
      persona: 'Priya Sharma',
      color: 'emerald',
      stages: [
        {
          stage: 'Discovery',
          action: 'Searches for NEET PG prep apps',
          touchpoint: 'Google Search / App Store',
          emotion: 'neutral',
          thoughts: 'Need a comprehensive platform',
          painPoints: ['Too many options available', 'Unclear which platform is best'],
          opportunities: ['Clear value proposition', 'User testimonials'],
        },
        {
          stage: 'Sign Up',
          action: 'Downloads app and creates account',
          touchpoint: 'Mobile App',
          emotion: 'positive',
          thoughts: 'Interface looks professional',
          painPoints: ['Long registration form', 'Email verification delay'],
          opportunities: ['Social login options', 'Quick onboarding'],
        },
        {
          stage: 'Exploration',
          action: 'Browses course content and features',
          touchpoint: 'Course Dashboard',
          emotion: 'neutral',
          thoughts: 'So much content, where to start?',
          painPoints: ['Overwhelming amount of content', 'No clear starting point'],
          opportunities: ['Guided tour', 'Personalized recommendations'],
        },
        {
          stage: 'First Video',
          action: 'Watches first lecture video',
          touchpoint: 'Video Player',
          emotion: 'positive',
          thoughts: 'Teaching quality is excellent',
          painPoints: ['Video buffering issues', 'No speed control initially visible'],
          opportunities: ['Smooth playback', 'Easy controls'],
        },
        {
          stage: 'Subscription',
          action: 'Decides to purchase subscription',
          touchpoint: 'Payment Page',
          emotion: 'negative',
          thoughts: 'Is this worth the investment?',
          painPoints: ['High price point', 'No trial period', 'Complex pricing tiers'],
          opportunities: ['Free trial', 'Clear ROI explanation', 'Flexible plans'],
        },
      ],
    },
    {
      title: 'Daily Study Session Journey',
      persona: 'Dr. Rahul Mehta',
      color: 'teal',
      stages: [
        {
          stage: 'Login',
          action: 'Opens app after work',
          touchpoint: 'Mobile App',
          emotion: 'negative',
          thoughts: 'Too tired but need to study',
          painPoints: ['Physical and mental fatigue', 'Lost motivation'],
          opportunities: ['Motivational reminders', 'Energy-adaptive content'],
        },
        {
          stage: 'Planning',
          action: 'Checks study schedule',
          touchpoint: 'Dashboard',
          emotion: 'neutral',
          thoughts: 'What should I focus on today?',
          painPoints: ['Difficulty deciding priorities', 'Behind schedule anxiety'],
          opportunities: ['Smart recommendations', 'Quick win suggestions'],
        },
        {
          stage: 'Learning',
          action: 'Studies high-yield topics',
          touchpoint: 'Video Lectures / Notes',
          emotion: 'positive',
          thoughts: 'Concise content saves time',
          painPoints: ['Interruptions from work calls', 'Difficulty concentrating'],
          opportunities: ['Offline mode', 'Bookmark feature', 'Resume from last point'],
        },
        {
          stage: 'Practice',
          action: 'Attempts quick quiz',
          touchpoint: 'Question Bank',
          emotion: 'negative',
          thoughts: 'I\'m making too many mistakes',
          painPoints: ['Poor performance', 'Self-doubt', 'Comparison with others'],
          opportunities: ['Progress tracking', 'Improvement analytics', 'Positive reinforcement'],
        },
        {
          stage: 'Review',
          action: 'Checks progress analytics',
          touchpoint: 'Analytics Dashboard',
          emotion: 'positive',
          thoughts: 'Small progress is still progress',
          painPoints: ['Not enough time for full analysis'],
          opportunities: ['Quick insights', 'Personalized tips', 'Achievable milestones'],
        },
      ],
    },
  ];

  const getEmotionIcon = (emotion: string) => {
    switch (emotion) {
      case 'positive':
        return <Smile className="text-green-500" size={24} />;
      case 'negative':
        return <Frown className="text-red-500" size={24} />;
      default:
        return <Meh className="text-yellow-500" size={24} />;
    }
  };

  const getEmotionColor = (emotion: string) => {
    switch (emotion) {
      case 'positive':
        return 'bg-green-100 border-green-300';
      case 'negative':
        return 'bg-red-100 border-red-300';
      default:
        return 'bg-yellow-100 border-yellow-300';
    }
  };

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string }> = {
      emerald: { bg: 'bg-emerald-100', text: 'text-emerald-700' },
      teal: { bg: 'bg-teal-100', text: 'text-teal-700' },
    };
    return colors[color];
  };

  const currentJourney = journeys[selectedJourney];
  const colors = getColorClasses(currentJourney.color);

  return (
    <div className="min-h-screen px-4 py-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">User Journey Maps</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto mb-8">
            Mapping the user experience across key scenarios to identify pain points and
            opportunities.
          </p>

          <div className="flex justify-center gap-4 flex-wrap">
            {journeys.map((journey, index) => (
              <button
                key={journey.title}
                onClick={() => setSelectedJourney(index)}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  selectedJourney === index
                    ? `${getColorClasses(journey.color).bg} ${getColorClasses(journey.color).text} shadow-md`
                    : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
                }`}
              >
                {journey.title}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 border border-slate-200 mb-8">
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-slate-900 mb-2">{currentJourney.title}</h3>
            <p className="text-slate-600">Persona: {currentJourney.persona}</p>
          </div>

          <div className="space-y-6">
            {currentJourney.stages.map((stage, index) => (
              <div key={index} className="relative">
                {index < currentJourney.stages.length - 1 && (
                  <div className="absolute left-8 top-20 w-0.5 h-full bg-slate-200" />
                )}

                <div className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div
                      className={`w-16 h-16 rounded-full ${getEmotionColor(stage.emotion)} border-2 flex items-center justify-center`}
                    >
                      {getEmotionIcon(stage.emotion)}
                    </div>
                  </div>

                  <div className="flex-grow">
                    <div className="bg-slate-50 rounded-lg p-6 border border-slate-200">
                      <div className="mb-4">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="text-xl font-bold text-slate-900">{stage.stage}</h4>
                          <span className={`text-xs px-2 py-1 rounded-full ${colors.bg} ${colors.text}`}>
                            Step {index + 1}
                          </span>
                        </div>
                        <p className="text-slate-700 font-medium">{stage.action}</p>
                        <p className="text-sm text-slate-500">Touchpoint: {stage.touchpoint}</p>
                      </div>

                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <Smile size={16} className="text-blue-500" />
                            <h5 className="font-semibold text-slate-900 text-sm">Thoughts</h5>
                          </div>
                          <p className="text-sm text-slate-600 italic">"{stage.thoughts}"</p>
                        </div>

                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <AlertCircle size={16} className="text-red-500" />
                            <h5 className="font-semibold text-slate-900 text-sm">Pain Points</h5>
                          </div>
                          <ul className="space-y-1">
                            {stage.painPoints.map((pain, idx) => (
                              <li key={idx} className="text-sm text-slate-600">
                                • {pain}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <TrendingUp size={16} className="text-green-500" />
                            <h5 className="font-semibold text-slate-900 text-sm">Opportunities</h5>
                          </div>
                          <ul className="space-y-1">
                            {stage.opportunities.map((opp, idx) => (
                              <li key={idx} className="text-sm text-slate-600">
                                • {opp}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200">
          <h4 className="font-semibold text-slate-900 mb-2">Journey Insights</h4>
          <p className="text-sm text-slate-700">
            The journey maps reveal critical moments where users experience friction or delight.
            Addressing pain points during onboarding and providing better guidance can significantly
            improve user retention and satisfaction.
          </p>
        </div>
      </div>
    </div>
  );
}
