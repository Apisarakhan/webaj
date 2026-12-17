import React, { useState, useMemo } from 'react';

function SpeakerSection({ items }) {
  const [searchText, setSearchText] = useState('');

  // กรองรายการวิทยากรตามหัวข้อ หน่วยงาน หรือปี
  const filteredItems = useMemo(() => {
    const query = searchText.trim().toLowerCase();
    if (!query) return items;

    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.place.toLowerCase().includes(query) ||
        item.year.toLowerCase().includes(query)
    );
  }, [items, searchText]);

  return (
    <section className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            วิทยากรและบริการวิชาการ
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            วิทยากรอบรม บรรยาย และปฏิบัติการให้หน่วยงานภาครัฐและเอกชน ({filteredItems.length} รายการ)
          </p>
        </div>

        <div className="relative">
          <i className="fas fa-search text-slate-400 text-xs absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="ค้นหาหัวข้อหรือหน่วยงาน..."
            className="w-full sm:w-64 pl-9 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-600"
          />
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500">
          ไม่พบข้อมูลวิทยากรที่ตรงกับคำค้นหา "{searchText}"
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-teal-300 transition-colors flex flex-col justify-between gap-3"
            >
              <div>
                <span className="inline-block text-xs font-bold text-teal-800 bg-teal-50 border border-teal-200/70 px-2.5 py-0.5 rounded-md mb-2.5">
                  {item.year}
                </span>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                  {item.title}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 flex items-start gap-2 pt-2 border-t border-slate-100">
                <i className="fas fa-map-marker-alt text-teal-600 mt-1 shrink-0 text-xs" />
                <span>{item.place}</span>
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default SpeakerSection;
