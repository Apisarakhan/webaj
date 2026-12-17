import React, { useState } from 'react';
import profilePic from '../assets/aj.png';

function Header({ profile, stats }) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  return (
    <header className="bg-white border-b border-slate-200">
      {/* แถบสีเอกลักษณ์ด้านบน */}
      <div className="h-1.5 bg-gradient-to-r from-teal-700 via-emerald-600 to-teal-500" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 md:py-14">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-10">
          {/* รูปโปรไฟล์ */}
          <div className="shrink-0">
            <div className="w-36 h-36 md:w-44 md:h-44 rounded-2xl bg-gradient-to-b from-teal-50 to-slate-100 border border-slate-200 shadow-sm overflow-hidden">
              <img
                src={profilePic}
                alt={`${profile.titlePrefix}${profile.firstName} ${profile.lastName}`}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* ข้อมูลหลักของอาจารย์ */}
          <div className="flex-1 text-center md:text-left">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-teal-50 text-teal-800 border border-teal-200/70">
                <i className="fas fa-university text-teal-600" />
                Kasetsart University
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                <i className="fas fa-graduation-cap text-slate-500" />
                {profile.degreeBadge}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              {profile.titlePrefix}
              <span className="text-teal-700">{profile.firstName}</span>{' '}
              {profile.lastName}
            </h1>
            <p className="text-sm font-medium text-slate-500 mt-1">
              {profile.fullNameEn}
            </p>

            <p className="text-base sm:text-lg font-semibold text-slate-700 mt-3">
              {profile.position}
            </p>
            <p className="text-sm text-slate-500 mt-0.5">
              {profile.department} {profile.faculty}
            </p>

            {/* ปุ่มช่องทางติดต่อ */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 mt-5">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-teal-700 text-white text-sm font-semibold hover:bg-teal-800 transition-colors"
              >
                <i className="fas fa-envelope text-xs" />
                {profile.email}
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-100 text-slate-700 text-sm font-medium hover:bg-slate-200 transition-colors"
                title="คัดลอกอีเมล"
              >
                <i className={`fas ${copiedEmail ? 'fa-check text-emerald-600' : 'fa-copy text-slate-500'} text-xs`} />
                {copiedEmail ? 'คัดลอกแล้ว' : 'คัดลอกอีเมล'}
              </button>

              <a
                href={`tel:${profile.phoneHref}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white text-slate-700 text-sm font-medium border border-slate-200 hover:border-teal-300 hover:text-teal-700 transition-colors"
              >
                <i className="fas fa-phone text-teal-600 text-xs" />
                {profile.phone}
              </a>
            </div>
          </div>
        </div>

        {/* แถบสรุปสถิติผลงาน (คำนวณจากข้อมูลจริงอัตโนมัติ) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8 pt-6 border-t border-slate-100">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-slate-50/80 border border-slate-200/70 rounded-xl px-4 py-3 text-center sm:text-left"
            >
              <div className="text-2xl font-extrabold text-teal-700">
                {stat.value}
              </div>
              <div className="text-xs font-medium text-slate-500 mt-0.5">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}

export default Header;
