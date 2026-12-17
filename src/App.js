import React, { useState } from 'react';
import {
  profileInfo,
  educationData,
  experienceData,
  researchData,
  speakerData,
  publicationData,
} from './data/profileData';
import Header from './components/Header';
import TabNav from './components/TabNav';
import ProfileSection from './components/ProfileSection';
import ResearchSection from './components/ResearchSection';
import SpeakerSection from './components/SpeakerSection';
import PublicationSection from './components/PublicationSection';
import DetailModal from './components/DetailModal';
import Footer from './components/Footer';

function App() {
  // State หลัก 2 ตัว: แท็บที่กำลังเปิดอยู่ และรายการที่ถูกคลิกเพื่อเปิด Modal
  const [activeTab, setActiveTab] = useState('profile');
  const [selectedItem, setSelectedItem] = useState(null);

  // รายการแท็บเมนู พร้อมจำนวนรายการแต่ละหมวด
  const tabs = [
    { id: 'profile', label: 'ประวัติ & การศึกษา', icon: 'fas fa-user' },
    { id: 'research', label: 'โครงการวิจัย', icon: 'fas fa-flask', count: researchData.length },
    { id: 'speaker', label: 'วิทยากร', icon: 'fas fa-microphone', count: speakerData.length },
    { id: 'publication', label: 'ผลงานวิชาการ', icon: 'fas fa-book-open', count: publicationData.length },
  ];

  // สรุปสถิติบนส่วนหัว คำนวณจากชุดข้อมูลจริงอัตโนมัติ
  const summaryStats = [
    { label: 'โครงการวิจัย', value: researchData.length },
    { label: 'ผลงานวิชาการตีพิมพ์', value: publicationData.length },
    { label: 'งานวิทยากรและอบรม', value: speakerData.length },
    { label: 'วุฒิการศึกษา', value: educationData.length },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      <Header profile={profileInfo} stats={summaryStats} />

      <TabNav
        tabs={tabs}
        activeTab={activeTab}
        onChangeTab={setActiveTab}
      />

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 md:py-10">
        {activeTab === 'profile' && (
          <ProfileSection
            education={educationData}
            experience={experienceData}
            interests={profileInfo.interests}
          />
        )}

        {activeTab === 'research' && (
          <ResearchSection
            items={researchData}
            onSelectItem={setSelectedItem}
          />
        )}

        {activeTab === 'speaker' && (
          <SpeakerSection items={speakerData} />
        )}

        {activeTab === 'publication' && (
          <PublicationSection
            items={publicationData}
            onSelectItem={setSelectedItem}
          />
        )}
      </main>

      <Footer profile={profileInfo} />

      <DetailModal
        selectedItem={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </div>
  );
}

export default App;
