// ข้อมูลทั้งหมดของอาจารย์ แยกไว้ในไฟล์เดียวเพื่อให้แก้ไขและอัปเดตได้ง่าย

export const profileInfo = {
  titlePrefix: 'ผศ.ดร.',
  firstName: 'ชโลธร',
  lastName: 'ชูทอง',
  fullNameEn: 'Asst. Prof. Dr. Chalothon Chootong',
  position: 'อาจารย์ประจำ และประธานหลักสูตรวิทยาการคอมพิวเตอร์',
  department: 'ภาควิชาวิทยาการคอมพิวเตอร์และสารสนเทศ',
  faculty: 'คณะวิทยาศาสตร์ ศรีราชา มหาวิทยาลัยเกษตรศาสตร์ วิทยาเขตศรีราชา',
  facultyEn: 'Faculty of Science at Sriracha, Kasetsart University Sriracha Campus',
  degreeBadge: 'Ph.D. in Computer Science',
  email: 'chootong.c@ku.th',
  phone: '097-998-7959',
  phoneHref: '0979987959',
  interests: [
    'Artificial Intelligence & Deep Learning',
    'Natural Language Processing (NLP)',
    'Computer Vision',
    'Recommendation Systems',
    'Data Analytics',
  ],
};

export const educationData = [
  {
    id: 'edu-1',
    year: '2564',
    title: 'Ph.D. in Computer Science and Information Engineering',
    place: 'National Central University, Taoyuan, Taiwan (R.O.C.)',
    desc: 'College of Electrical Engineering & Computer Science',
  },
  {
    id: 'edu-2',
    year: '2555',
    title: 'M.S. (Computer Science)',
    place: 'สถาบันบัณฑิตพัฒนบริหารศาสตร์ (NIDA), ประเทศไทย',
    desc: 'หลักสูตรวิทยาศาสตรมหาบัณฑิต สาขาวิทยาการคอมพิวเตอร์',
  },
  {
    id: 'edu-3',
    year: '2551',
    title: 'B.S. (Computer Science), เกียรตินิยมอันดับหนึ่ง',
    place: 'มหาวิทยาลัยเกษตรศาสตร์ วิทยาเขตศรีราชา, ประเทศไทย',
    desc: 'หลักสูตรวิทยาศาสตรบัณฑิต สาขาวิทยาการคอมพิวเตอร์',
  },
];

export const experienceData = [
  {
    id: 'exp-1',
    period: '2552 - ปัจจุบัน',
    role: 'อาจารย์ประจำ',
    place: 'ภาควิชาวิทยาการคอมพิวเตอร์และสารสนเทศ คณะวิทยาศาสตร์ ศรีราชา มหาวิทยาลัยเกษตรศาสตร์ วิทยาเขตศรีราชา',
    current: true,
  },
  {
    id: 'exp-2',
    period: 'ปัจจุบัน',
    role: 'ประธานหลักสูตรวิทยาการคอมพิวเตอร์',
    place: 'ภาควิชาวิทยาการคอมพิวเตอร์และสารสนเทศ คณะวิทยาศาสตร์ ศรีราชา',
    current: true,
  },
  {
    id: 'exp-3',
    period: '2564 - ปัจจุบัน',
    role: 'ICDL Trainer Thailand',
    place: 'ICDL Thailand',
    current: true,
  },
  {
    id: 'exp-4',
    period: '2563 - 2565',
    role: 'ผู้ช่วยคณบดี ฝ่ายวิเทศสัมพันธ์',
    place: 'คณะวิทยาศาสตร์ ศรีราชา มหาวิทยาลัยเกษตรศาสตร์ วิทยาเขตศรีราชา',
    current: false,
  },
  {
    id: 'exp-5',
    period: '2551 - 2552',
    role: 'นักพัฒนาระบบ (System Developer)',
    place: 'Soft Square Group, Thailand',
    current: false,
  },
];

export const researchData = [
  {
    id: 'res-1',
    year: '2568 - ปัจจุบัน',
    status: 'ongoing',
    title: 'Diplodia Cloud App: AI-Based Diplodia Ear Rot Detection',
    role: 'หัวหน้าโครงการ',
    details: 'ร่วมกับ บริษัท Syngenta Seeds (Thailand) Limited',
  },
  {
    id: 'res-2',
    year: '2566 - ปัจจุบัน',
    status: 'ongoing',
    title: 'การสกัดและระบุข้อมูลจากฉลากยาไทยสำหรับการใช้งานของผู้สูงอายุโดยใช้เทคนิคการเรียนรู้เชิงลึก',
    role: 'หัวหน้าโครงการ',
    details: 'ทุนพัฒนานักวิจัย คณะวิทยาศาสตร์ ศรีราชา ประจำปีงบประมาณ 2566',
  },
  {
    id: 'res-3',
    year: '2565 - ปัจจุบัน',
    status: 'ongoing',
    title: 'การพัฒนาตัวแบบเพื่อการค้นหาสถานที่ที่น่าสนใจและนำเสนอข้อมูลสำหรับการท่องเที่ยวประเทศไทย',
    role: 'ผู้ร่วมโครงการ',
    details: 'ร่วมกับ คณะวิทยาศาสตร์ ศรีราชา',
  },
  {
    id: 'res-4',
    year: '2565 - 2566',
    status: 'completed',
    title: 'วิจัยและพัฒนาต้นแบบโมบายแอปพลิเคชันการฝึกฝนบอดี้เวทโดยแบบจำลองอัจฉริยะ',
    role: 'หัวหน้าโครงการ',
    details: 'ร่วมกับ บริษัท ลอนช์แพลทฟอร์ม',
  },
  {
    id: 'res-5',
    year: '2565 - 2566',
    status: 'completed',
    title: 'การพัฒนาระบบบันทึกข้อมูลสภาพแวดล้อมในแปลงข้าวเพื่อเตรียมพร้อมรับการเปลี่ยนแปลงของภูมิอากาศโลก',
    role: 'ผู้ร่วมโครงการ',
    details: 'โครงการวิจัยย่อย ร่วมกับ ศูนย์พันธุวิศวกรรมและเทคโนโลยีชีวภาพแห่งชาติ (BIOTEC)',
  },
  {
    id: 'res-6',
    year: '2564 - 2565',
    status: 'completed',
    title: 'การศึกษาทักษะด้านเทคโนโลยีสารสนเทศและการสื่อสาร (ICT) เพื่อเพิ่มประสิทธิภาพการค้นหาเนื้อหาสำหรับภาษาโปรแกรม',
    role: 'ผู้ร่วมโครงการ',
    details: 'ร่วมกับ คณะวิทยาศาสตร์ ศรีราชา',
  },
  {
    id: 'res-7',
    year: '2560 - 2562',
    status: 'completed',
    title: 'An automatic recommendation system for student class study and major/career planning',
    role: 'นักวิจัย',
    details: 'งานวิจัยร่วมระหว่างไต้หวัน-มองโกเลีย, รหัสโครงการ MOST 105-2923-S-008-001-MY3',
  },
  {
    id: 'res-8',
    year: '2560 - 2563',
    status: 'completed',
    title: 'Summer Students-Training Program (新南向國際交流)',
    role: 'ผู้ประสานงานโครงการ',
    details: 'ความร่วมมือระหว่างมหาวิทยาลัยไทยและไต้หวัน',
  },
];

export const speakerData = [
  {
    id: 'spk-1',
    year: 'พ.ค. 2568',
    title: 'พื้นฐาน AI และ Basic CNN, YOLO, Computer Vision',
    place: 'Super AI Season 5 (AI Innovator) ม.เกษตรฯ ศรีราชา ร่วมกับ สมาคม AI แห่งประเทศไทย',
  },
  {
    id: 'spk-2',
    year: 'พ.ค. 2568',
    title: 'การสร้างเวิร์กโฟลว์และแอปพลิเคชันอัตโนมัติด้วย Microsoft Automate และ Power Apps',
    place: 'Digital Academy Thailand',
  },
  {
    id: 'spk-3',
    year: 'ม.ค. 2568',
    title: 'การเพิ่ม Productivity ในการทำงานด้วย Generative AI (3 รุ่น)',
    place: 'สถาบันวิจัยและพัฒนาอัญมณีและเครื่องประดับแห่งชาติ (GIT)',
  },
  {
    id: 'spk-4',
    year: '2567 - 2568',
    title: 'Data Analytics Module on Business Intelligence',
    place: 'BOI-STI Upskill Training for Western Digital (Thailand)',
  },
  {
    id: 'spk-5',
    year: '2567',
    title: 'Microsoft 365: Planner, Teams, Forms และ Power Automate (3 รุ่น)',
    place: 'Digital Academy Thailand',
  },
  {
    id: 'spk-6',
    year: '2566',
    title: 'Power BI Reporting and Data Presentation Tools',
    place: 'Office of Basic Education Commission (OBEC)',
  },
  {
    id: 'spk-7',
    year: '2566',
    title: 'NoSQL with MongoDB',
    place: 'Office of Basic Education Commission (OBEC)',
  },
  {
    id: 'spk-8',
    year: 'พ.ย. 2566',
    title: 'The Implementation of Deep Learning for Research Based on Real Life Problems',
    place: 'School of Computing, Telkom University',
  },
  {
    id: 'spk-9',
    year: '2565 - 2566',
    title: 'Smart Chatbot in Line Application (4 รุ่น)',
    place: 'Digital Academy Thailand',
  },
  {
    id: 'spk-10',
    year: 'ก.ค. 2565',
    title: 'การใช้เครื่องมือสร้างรายงานและการนำเสนอข้อมูลสารสนเทศ (Data Visualization)',
    place: 'รูปแบบออนไลน์',
  },
  {
    id: 'spk-11',
    year: 'มิ.ย. 2565',
    title: 'Web Application with PHP',
    place: 'ร่วมกับเอ็มเวริค์กรุ๊ป กระทรวงพาณิชย์',
  },
  {
    id: 'spk-12',
    year: 'ก.พ. 2565',
    title: 'Advanced Data Science and Machine Learning',
    place: 'Digital Academy Thailand',
  },
  {
    id: 'spk-13',
    year: '2565',
    title: 'เครื่องมือสนับสนุนการวิเคราะห์ข้อมูลด้วย AI และ Machine Learning Tools',
    place: 'ร่วมกับเอ็มเวริค์กรุ๊ป กระทรวงพาณิชย์',
  },
  {
    id: 'spk-14',
    year: '2562',
    title: 'ฝึกอบรมเชิงปฏิบัติการการเขียนข้อเสนองานนวัตกรรม',
    place: 'Excise Innovation Awards 2019 กรมสรรพสามิต',
  },
  {
    id: 'spk-15',
    year: '2560 - 2562',
    title: 'คณะกรรมการการประชุมวิชาการระดับนานาชาติ',
    place: 'Int. Conf. on Ubi-Media Computing',
  },
  {
    id: 'spk-16',
    year: '2556',
    title: 'ผู้ช่วยวิทยากร: พัฒนาเทคโนโลยีสารสนเทศภายใต้แผนแม่บท ICT',
    place: 'กรมปศุสัตว์',
  },
];

export const publicationData = [
  {
    id: 'pub-1',
    year: '2025',
    type: 'journal',
    title: 'SIFT-Based Depth Estimation for Accurate 3D Reconstruction in Cultural Heritage Preservation',
    source: 'Applied System Innovation',
    fullCitation:
      'Porawat Visutsak, Xiabi Liu, Chalothon Choothong, and Fuangfar Pensiri. 2025. "SIFT-Based Depth Estimation for Accurate 3D Reconstruction in Cultural Heritage Preservation" Applied System Innovation 8, no. 2: 43. https://doi.org/10.3390/asi8020043 (2025)',
  },
  {
    id: 'pub-2',
    year: '2023',
    type: 'conference',
    title: 'Apply Machine-Learning Model for Clustering Rowing Players',
    source: 'Proceedings of the 2023 12th Int. Conf. on Networks (IEEE)',
    fullCitation:
      'Patcharawit Wilaikaew, Watchara Noisriphan, Chien Chang Chen, Jirawan Charoensuk, Somchoke Ruengitinun, Chalothon Chootong, "Apply Machine-Learning Model for Clustering Rowing Players", Proceedings of the 2023 12th International Conference on Networks, Communication and Computing, pp. 218-224 (2023)',
  },
  {
    id: 'pub-3',
    year: '2022',
    type: 'journal',
    title: 'Tech-Talk-Sum: fine-tuning extractive summarization and enhancing BERT text contextualization',
    source: 'Multimedia Tools and Applications',
    fullCitation:
      'Chalothon Chootong, Timothy K Shih, "Tech-Talk-Sum: fine-tuning extractive summarization and enhancing BERT text contextualization for technological talk videos", Multimedia Tools and Applications, pp. 1-18 (2022)',
  },
  {
    id: 'pub-4',
    year: '2022',
    type: 'journal',
    title: 'Cognitive level classification on information communication technology skills for blog',
    source: 'Int. Journal of Electrical & Computer Engineering',
    fullCitation:
      'Chalothon Chootong, Jirawan Charoensuk. Cognitive level classification on information communication technology skills for blog. International Journal of Electrical & Computer Engineering (2088-8708). 2022;12(6):6387-6396. doi:10.11591/ijece.v12i6.pp6387-6396 (2022)',
  },
  {
    id: 'pub-5',
    year: '2022',
    type: 'conference',
    title: 'Development and Visualization of PS-Dict: a Programmer Skills Dictionary',
    source: 'ITC-CSCC (IEEE)',
    fullCitation:
      'Jirawan Charoensuk, Thaninrat Phansiri, Jessada Abdulroman and Chalothon Chootong, Development and Visualization of PS-Dict: a Programmer Skills Dictionary, 2022 37th International Technical Conference on Circuits/Systems, Computers and Communications (ITC-CSCC), 2022, pp. 383-386, doi: 10.1109/ITC-CSCC55581.2022.9895097 (2022)',
  },
  {
    id: 'pub-6',
    year: '2021',
    type: 'journal',
    title: 'An attention enhanced sentence feature network for subtitle extraction and summarization',
    source: 'Expert Systems With Applications',
    fullCitation:
      'Chalothon Chootong, Timothy K Shih, Ankhtuya Ochirbat, Worapot Sommool, Yung-Yu Zhuang, "An attention enhanced sentence feature network for subtitle extraction and summarization", Expert Systems With Applications, 178 (2021)',
  },
  {
    id: 'pub-7',
    year: '2021',
    type: 'journal',
    title: 'Predicting the determinants of online learning adoption during the COVID-19 outbreak',
    source: 'Interactive Technology and Smart Education',
    fullCitation:
      'Nattaporn Thongsri, Chalothon Chootong, Orawan Tripak, Piyaporn Piyawanitsatian, Rungtip Saengae, "Predicting the determinants of online learning adoption during the COVID-19 outbreak: a two-staged hybrid SEM-neural network approach", Interactive Technology and Smart Education, ISSN: 1741-5659 (2021)',
  },
  {
    id: 'pub-8',
    year: '2019',
    type: 'journal',
    title: 'LCRec: Learning Content Recommendation (Wiki-based Skill Book)',
    source: 'Journal of Internet Technology',
    fullCitation:
      'Chalothon Chootong, Timothy K. Shih, Ankhtuya Ochirbat, Worapot Sommool, WKTM Gunarathne, Carl K. Chang, "LCRec: Learning Content Recommendation (Wiki-based Skill Book)", Journal of Internet Technology, Vol. 20(6), pp. 1753-1766 (2019)',
  },
  {
    id: 'pub-9',
    year: '2019',
    type: 'conference',
    title: 'Automatic Book Generation by using ICT Job-Skills and Computing Curricula',
    source: 'Ubi-Media Computing (IEEE)',
    fullCitation:
      'Ankhtuya Ochirbat, Timothy K Shih, Chalothon Chootong, Worapot Sommool, WKTM Gunarathne, "Automatic Book Generation by using ICT Job-Skills and Computing Curricula", 2019 Twelfth International Conference on Ubi-Media Computing (Ubi-Media), IEEE, pp. 74-78 (2019)',
  },
  {
    id: 'pub-10',
    year: '2019',
    type: 'conference',
    title: "VA Algorithm for Elderly's Falling Detection with 2D-Pose-Estimation",
    source: 'Ubi-Media Computing (IEEE)',
    fullCitation:
      "Pichayakul Jenpoomjai, Potsawat Wosri, Somchoke Ruengittinun, Chih-Lin Hu, Chalothon Chootong, \"VA Algorithm for Elderly's Falling Detection with 2D-Pose-Estimation\", 2019 Twelfth International Conference on Ubi-Media Computing (Ubi-Media), IEEE, pp. 236-240 (2019)",
  },
  {
    id: 'pub-11',
    year: '2018',
    type: 'journal',
    title: 'Hybrid occupation recommendation for adolescents on interest, profile, and behavior',
    source: 'Telematics and Informatics',
    fullCitation:
      'Ankhtuya Ochirbat, Timothy K Shih, Chalothon Chootong, Worapot Sommool, WKTM Gunarathne, Hai-Hui Wang, Zhao-Heng Ma, "Hybrid occupation recommendation for adolescents on interest, profile, and behavior", Telematics and Informatics, Vol. 35(3), pp. 534-550 (2018)',
  },
  {
    id: 'pub-12',
    year: '2018',
    type: 'conference',
    title: 'Web-Based Learning Object Search Engine Solution Together with Data Visualization',
    source: 'IEEE COMPSAC',
    fullCitation:
      'WKTM Gunarathne, Chalothon Chootong, Worapot Sommool, Ankhtuya Ochirbat, Yi-Cheng Chen, Sorel Reisman, Timothy K Shih, "Web-Based Learning Object Search Engine Solution Together with Data Visualization: The Case of MERLOT II", 2018 IEEE 42nd Annual Computer Software and Applications Conference (COMPSAC), IEEE, pp. 1026-1031 (2018)',
  },
  {
    id: 'pub-13',
    year: '2017',
    type: 'conference',
    title: 'Home care with IoT support: Architecture design and functionality',
    source: 'Ubi-Media Computing (IEEE)',
    fullCitation:
      'Chih-Lin Hu, Ssuwei Chen, Liangxing Guo, Chalothon Chootong, Lin Hui, "Home care with IoT support: Architecture design and functionality", 2017 10th International Conference on Ubi-Media Computing (Ubi-Media), IEEE (2017)',
  },
  {
    id: 'pub-14',
    year: '2017',
    type: 'conference',
    title: 'Online courses recommendation system based on industry occupation skills requirements',
    source: 'Ubi-Media Computing (IEEE)',
    fullCitation:
      'Hai-Hui Wang, Chalothon Chootong, Ankhtuya Ochirbat, Worapot Sommool, WKTM Gunarathne, Timothy K Shih, "Online courses recommendation system based on industry occupation skills requirements", 2017 10th International Conference on Ubi-Media Computing (Ubi-Media), IEEE (2017)',
  },
  {
    id: 'pub-15',
    year: '2012',
    type: 'journal',
    title: 'Trading Signal Generation Using A Combination of Chart Patterns and Indicators',
    source: 'IJCSI',
    fullCitation:
      'Chalothon Chootong, Ohm Sornil, "Trading Signal Generation Using A Combination of Chart Patterns and Indicators", International Journal of Computer Science Issues (IJCSI), Vol. 9(6), pp. 202 (2012)',
  },
  {
    id: 'pub-16',
    year: '2012',
    type: 'conference',
    title: 'Combining Chart Patterns and Indicators for Identifying Stock Trading Signals',
    source: 'ICSTE (ASME Press)',
    fullCitation:
      'Chalothon Chootong, Ohm Sornil, "Combining Chart Patterns and Indicators for Identifying Stock Trading Signals", International Conference on Software Technology and Engineering (ICSTE 2012), ASME Press (2012)',
  },
];
