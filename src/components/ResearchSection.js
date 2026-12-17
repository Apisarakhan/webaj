import React, { useState, useMemo } from 'react';

const STATUS_FILTERS = [
  { id: 'all', label: 'ทั้งหมด' },
  { id: 'ongoing', label: 'กำลังดำเนินการ' },
  { id: 'completed', label: 'เสร็จสิ้นแล้ว' },
];

function ResearchSection({ items, onSelectItem }) {
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // กรองรายการวิจัยตามสถานะและคำค้นหา
  const filteredItems = useMemo(() => {
    const query = searchText.trim().toLowerCase();
    return items.filter((item) => {
      const matchStatus = statusFilter === 'all' || item.status === statusFilter;
      const matchQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.role.toLowerCase().includes(query) ||
        item.details.toLowerCase().includes(query) ||
        item.year.toLowerCase().includes(query);

      return matchStatus && matchQuery;
    });
  }, [items, searchText, statusFilter]);

  return (
    <section className="space-y-6 animate-fade-in">
      {/* หัวข้อ + ช่องค้นหาและตัวกรอง */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">โครงการวิจัย</h2>
          <p className="text-sm text-slate-500 mt-1">
            คลิกที่แต่ละโครงการเพื่อดูรายละเอียดเพิ่มเติม ({filteredItems.length} โครงการ)
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5">
          {/* ช่องค้นหา */}
          <div className="relative">
            <i className="fas fa-search text-slate-400 text-xs absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="ค้นหาชื่อโครงการหรือหน่วยงาน..."
              className="w-full sm:w-64 pl-9 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-600"
            />
          </div>

          {/* ปุ่มกรองสถานะ */}
          <div className="inline-flex bg-slate-100 p-1 rounded-lg self-start">
            {STATUS_FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setStatusFilter(filter.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  statusFilter === filter.id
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

      {/* รายการการ์ดโครงการวิจัย */}
      {filteredItems.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500">
          ไม่พบโครงการวิจัยที่ตรงกับคำค้นหา "{searchText}"
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredItems.map((item) => {
            const isOngoing = item.status === 'ongoing';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectItem({ kind: 'research', data: item })}
                className="text-left bg-white rounded-2xl border border-slate-200 p-5 hover:border-teal-400 hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-xs font-semibold px-2.5 py-0.5 rounded-md ${
                        isOngoing
                          ? 'bg-teal-700 text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {item.year}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      <i className="fas fa-user-tag text-teal-600 mr-1" />
                      {item.role}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 group-hover:text-teal-700 transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-500 mt-2 line-clamp-2">
                    {item.details}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-teal-700">
                  <span>ดูรายละเอียดโครงการ</span>
                  <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default ResearchSection;
