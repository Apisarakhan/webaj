import React, { useState, useMemo } from 'react';

const TYPE_FILTERS = [
  { id: 'all', label: 'ทั้งหมด' },
  { id: 'journal', label: 'วารสาร (Journal)' },
  { id: 'conference', label: 'ประชุมวิชาการ (Conference)' },
];

function PublicationSection({ items, onSelectItem }) {
  const [searchText, setSearchText] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');

  // กรองผลงานวิชาการตามประเภทและคำค้นหา
  const filteredItems = useMemo(() => {
    const query = searchText.trim().toLowerCase();
    return items.filter((pub) => {
      const matchType = typeFilter === 'all' || pub.type === typeFilter;
      const matchQuery =
        !query ||
        pub.title.toLowerCase().includes(query) ||
        pub.source.toLowerCase().includes(query) ||
        pub.year.includes(query);

      return matchType && matchQuery;
    });
  }, [items, searchText, typeFilter]);

  return (
    <section className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">ผลงานทางวิชาการ</h2>
          <p className="text-sm text-slate-500 mt-1">
            คลิกที่บทความเพื่อดูและคัดลอก Full Citation ({filteredItems.length} บทความ)
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative">
            <i className="fas fa-search text-slate-400 text-xs absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="ค้นหาชื่อบทความ วารสาร หรือปี..."
              className="w-full sm:w-64 pl-9 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-600"
            />
          </div>

          <div className="inline-flex bg-slate-100 p-1 rounded-lg self-start">
            {TYPE_FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setTypeFilter(filter.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  typeFilter === filter.id
                    ? 'bg-white text-teal-700 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500">
          ไม่พบผลงานทางวิชาการที่ตรงกับคำค้นหา "{searchText}"
        </div>
      ) : (
        <div className="space-y-3">
          {filteredItems.map((pub) => (
            <button
              key={pub.id}
              type="button"
              onClick={() => onSelectItem({ kind: 'publication', data: pub })}
              className="w-full text-left bg-white rounded-2xl border border-slate-200 p-5 hover:border-teal-400 hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center gap-4 group"
            >
              {/* ปีที่ตีพิมพ์ */}
              <div className="sm:w-16 shrink-0 flex sm:flex-col items-center sm:items-start gap-2 sm:gap-1 sm:border-r sm:border-slate-100 sm:pr-4">
                <span className="text-lg font-extrabold text-teal-700">
                  {pub.year}
                </span>
                <span
                  className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${
                    pub.type === 'journal'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-sky-50 text-sky-700'
                  }`}
                >
                  {pub.type === 'journal' ? 'Journal' : 'Conf.'}
                </span>
              </div>

              {/* ชื่อบทความและแหล่งตีพิมพ์ */}
              <div className="flex-1 min-w-0">
                <h3 className="text-base font-bold text-slate-900 group-hover:text-teal-700 transition-colors leading-snug">
                  {pub.title}
                </h3>
                <p className="text-sm text-slate-500 mt-1 italic">
                  {pub.source}
                </p>
              </div>

              {/* ไอคอนดูรายละเอียด */}
              <div className="shrink-0 text-xs font-semibold text-teal-700 flex items-center gap-1.5">
                <span className="sm:hidden">ดู Citation</span>
                <i className="fas fa-chevron-right text-slate-300 group-hover:text-teal-600 group-hover:translate-x-0.5 transition-all" />
              </div>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

export default PublicationSection;
