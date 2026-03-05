import { Target, Users, Calendar, Award } from 'lucide-react';

export default function Overview() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Project Overview</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Understanding the needs and challenges of medical students preparing for
            competitive postgraduate entrance examinations in India.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200">
            <div className="flex items-start gap-4 mb-4">
              <div className="bg-emerald-100 p-3 rounded-lg">
                <Target size={24} className="text-emerald-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Project Goal</h3>
                <p className="text-slate-600">
                  Analyze the user experience of medical students using PrepLadder to
                  identify pain points, opportunities, and areas for improvement in the
                  learning journey.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200">
            <div className="flex items-start gap-4 mb-4">
              <div className="bg-teal-100 p-3 rounded-lg">
                <Users size={24} className="text-teal-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Target Users</h3>
                <p className="text-slate-600">
                  Medical students in their final year, recent graduates, and working
                  professionals preparing for NEET PG, FMGE, and other medical
                  postgraduate exams.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200">
            <div className="flex items-start gap-4 mb-4">
              <div className="bg-cyan-100 p-3 rounded-lg">
                <Calendar size={24} className="text-cyan-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Timeline</h3>
                <p className="text-slate-600">
                  Typical preparation period ranges from 6-18 months, with intensive study
                  schedules, multiple revision cycles, and regular mock tests leading up to
                  the examination.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200">
            <div className="flex items-start gap-4 mb-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Award size={24} className="text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Success Metrics</h3>
                <p className="text-slate-600">
                  Achieving target rank in competitive exams, consistent improvement in
                  mock test scores, completion of syllabus coverage, and building
                  confidence through structured learning.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-8 border border-emerald-200">
          <h3 className="text-2xl font-semibold text-slate-900 mb-4">Research Context</h3>
          <p className="text-slate-700 leading-relaxed mb-4">
            PrepLadder is a leading online learning platform specifically designed for medical
            students preparing for postgraduate entrance examinations. The platform offers video
            lectures, notes, question banks, mock tests, and performance analytics.
          </p>
          <p className="text-slate-700 leading-relaxed">
            This case study examines the user experience through the lens of three distinct
            personas, mapping their emotional states, pain points, and moments of delight
            throughout their learning journey.
          </p>
        </div>
      </div>
    </div>
  );
}
