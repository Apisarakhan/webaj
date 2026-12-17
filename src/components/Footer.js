import React from 'react';

function Footer({ profile }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-slate-200 mt-auto">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 text-center">
        <p className="font-bold text-slate-800 text-sm">
          {profile.titlePrefix}
          {profile.firstName} {profile.lastName} ({profile.fullNameEn})
        </p>
        <p className="text-xs text-slate-500 mt-1">{profile.facultyEn}</p>
        <p className="text-xs text-slate-400 mt-3">
          &copy; {currentYear} {profile.fullNameEn}
        </p>
      </div>
    </footer>
  );
}

export default Footer;
