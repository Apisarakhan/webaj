import React, { useEffect, useState } from 'react';

function DetailModal({ selectedItem, onClose }) {
  const [copied, setCopied] = useState(false);

  // ล็อกการเลื่อนหน้าจอพื้นหลัง และรองรับการกดปุ่ม Esc เพื่อปิดหน้าต่าง
  useEffect(() => {
    if (!selectedItem) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedItem, onClose]);

  if (!selectedItem) return null;

  const { kind, data } = selectedItem;
  const isResearch = kind === 'research';

  const handleCopyCitation = () => {
    if (navigator.clipboard && data.fullCitation) {
      navigator.clipboard.writeText(data.fullCitation);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {/* ฉากหลังสีเข้ม คลิกเพื่อปิดได้ */}
      <div
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* กล่องรายละเอียด */}
      <div className="relative z-10 w-full max-w-2xl bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden animate-fade-in">
        {/* ส่วนหัว Modal */}
        <div className="px-6 py-5 bg-slate-50 border-b border-slate-200 flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="inline-block px-2.5 py-0.5 rounded-md text-xs font-bold bg-teal-700 text-white">
                {data.year}
              </span>
              <span className="inline-block px-2.5 py-0.5 rounded-md text-xs font-semibold bg-slate-200/80 text-slate-700">
                {isResearch
                  ? 'โครงการวิจัย'
                  : data.type === 'journal'
                  ? 'วารสารวิชาการ (Journal)'
                  : 'ประชุมวิชาการ (Conference)'}
              </span>
            </div>
            <h3
              id="modal-title"
              className="text-lg sm:text-xl font-bold text-slate-900 leading-snug"
            >
              {data.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่าง"
            className="shrink-0 w-8 h-8 rounded-lg bg-slate-200/80 text-slate-600 hover:bg-slate-300 hover:text-slate-900 flex items-center justify-center transition-colors"
          >
            <i className="fas fa-times text-sm" />
          </button>
        </div>

        {/* เนื้อหาด้านใน */}
        <div className="p-6 space-y-5 max-h-[65vh] overflow-y-auto">
          {isResearch ? (
            <>
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                  บทบาทในโครงการ
                </h4>
                <p className="text-slate-800 font-semibold flex items-center gap-2">
                  <i className="fas fa-user-tag text-teal-600 text-sm" />
                  {data.role}
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                  รายละเอียด / แหล่งทุน / หน่วยงานร่วม
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {data.details}
                </p>
              </div>
            </>
          ) : (
            <>
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                  แหล่งตีพิมพ์ (Published In)
                </h4>
                <p className="text-slate-800 font-semibold italic">
                  {data.source}
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Full Citation
                  </h4>
                  <button
                    type="button"
                    onClick={handleCopyCitation}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:border-teal-400 hover:text-teal-700 transition-colors"
                  >
                    <i
                      className={`fas ${
                        copied ? 'fa-check text-emerald-600' : 'fa-copy'
                      }`}
                    />
                    {copied ? 'คัดลอกแล้ว' : 'คัดลอก Citation'}
                  </button>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed break-words">
                  {data.fullCitation}
                </p>
              </div>
            </>
          )}
        </div>

        {/* ส่วนท้าย Modal */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-teal-700 transition-colors"
          >
            ปิดหน้าต่าง
          </button>
        </div>
      </div>
    </div>
  );
}

export default DetailModal;
