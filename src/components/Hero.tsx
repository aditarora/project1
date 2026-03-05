import { GraduationCap, ChevronDown } from 'lucide-react';

export default function Hero() {
  const scrollToOverview = () => {
    const element = document.getElementById('overview');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-16">
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex justify-center mb-6">
          <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-4 rounded-2xl">
            <GraduationCap size={64} className="text-white" />
          </div>
        </div>

        <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
          PrepLadder UX Case Study
        </h1>

        <p className="text-xl text-slate-600 mb-4">
          Medical PG Exam Preparation Platform
        </p>

        <p className="text-lg text-slate-500 max-w-2xl mx-auto mb-12 leading-relaxed">
          A comprehensive user experience analysis exploring how medical students prepare
          for postgraduate entrance examinations through the PrepLadder platform.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <div className="bg-white rounded-lg p-6 shadow-sm border border-slate-200">
            <div className="text-3xl font-bold text-emerald-600 mb-2">3</div>
            <div className="text-sm text-slate-600">User Personas</div>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm border border-slate-200">
            <div className="text-3xl font-bold text-teal-600 mb-2">3</div>
            <div className="text-sm text-slate-600">Empathy Maps</div>
          </div>
          <div className="bg-white rounded-lg p-6 shadow-sm border border-slate-200">
            <div className="text-3xl font-bold text-cyan-600 mb-2">2</div>
            <div className="text-sm text-slate-600">Journey Maps</div>
          </div>
        </div>

        <button
          onClick={scrollToOverview}
          className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors animate-bounce"
        >
          <span className="text-sm font-medium">Scroll to explore</span>
          <ChevronDown size={20} />
        </button>
      </div>
    </div>
  );
}
