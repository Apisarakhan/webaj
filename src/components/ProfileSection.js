import React from 'react';

function ProfileSection({ education, experience, interests }) {
  return (
    <section className="space-y-6 animate-fade-in">
      {/* ความเชี่ยวชาญ / หัวข้อวิจัยที่สนใจ */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2.5 mb-4">
          <span className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center text-sm">
            <i className="fas fa-lightbulb" />
          </span>
          สาขาที่เชี่ยวชาญและความสนใจด้านวิจัย
        </h2>
        <div className="flex flex-wrap gap-2">
          {interests.map((topic) => (
            <span
              key={topic}
              className="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-sm font-medium text-slate-700"
            >
              {topic}
            </span>
          ))}
        </div>
      </div>

      {/* การศึกษา และ ประสบการณ์ทำงาน */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* การ์ดประวัติการศึกษา */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2.5 mb-6">
            <span className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center text-sm">
              <i className="fas fa-graduation-cap" />
            </span>
            ประวัติการศึกษา
          </h2>

          <div className="space-y-6 border-l-2 border-slate-200 pl-5 ml-2">
            {education.map((edu) => (
              <div key={edu.id} className="relative">
                <span className="absolute -left-[27px] top-1.5 w-3 h-3 rounded-full bg-teal-600 ring-4 ring-white" />
                <span className="inline-block text-xs font-bold text-teal-800 bg-teal-50 border border-teal-200/70 px-2.5 py-0.5 rounded-md mb-1.5">
                  พ.ศ. {edu.year}
                </span>
                <h3 className="text-base font-bold text-slate-900 leading-snug">
                  {edu.title}
                </h3>
                <p className="text-sm text-slate-600 mt-1">{edu.place}</p>
                <p className="text-xs text-slate-400 mt-0.5">{edu.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* การ์ดประสบการณ์ทำงาน */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2.5 mb-6">
            <span className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center text-sm">
              <i className="fas fa-briefcase" />
            </span>
            ประสบการณ์ทำงานและตำแหน่งบริหาร
          </h2>

          <div className="space-y-3">
            {experience.map((exp) => (
              <div
                key={exp.id}
                className="p-4 rounded-xl bg-slate-50/70 border border-slate-200/80 hover:border-teal-200 transition-colors"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">
                    {exp.role}
                  </h3>
                  <span
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-md ${
                      exp.current
                        ? 'bg-teal-50 text-teal-800 border border-teal-200/70'
                        : 'bg-white text-slate-500 border border-slate-200'
                    }`}
                  >
                    {exp.period}
                  </span>
                </div>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                  {exp.place}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProfileSection;
