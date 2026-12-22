export type SubjectId =
  | 'earth-space'
  | 'physics'
  | 'civic-duty'
  | 'anti-corruption'
  | 'guidance'
  | 'community-service'
  | 'academic-clubs'
  | 'public-service';

export type UnitCategory = 'all' | 'cosmos' | 'solar' | 'tech';

export interface LessonTopic {
  id: string;
  label: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonUnit {
  id: string;
  numberLabel: string;
  domainLabel: string;
  accentTone: 'primary' | 'tertiary';
  category: Exclude<UnitCategory, 'all'>;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  topics: LessonTopic[];
  summaryPoints: string[];
  formulaLabel: string;
  formula: string;
  examTip: string;
  secondaryAction:
    | { type: 'timeline'; label: string }
    | { type: 'hr'; label: string }
    | { type: 'kepler'; label: string }
    | { type: 'kepler-circular'; label: string };
  quiz: QuizQuestion;
}

export interface TimelineEpoch {
  id: number;
  timeLabel: string;
  title: string;
  summary: string;
  tone: 'primary' | 'tertiary';
  examFocus: string;
  unitId: string;
  unitCtaLabel: string;
}

export interface HRStar {
  id: 'siriusB' | 'sun' | 'betelgeuse' | 'rigel';
  buttonLabel: string;
  cx: number;
  cy: number;
  temp: string;
  lum: string;
  spec: string;
  starColor: string;
  ringColor: string;
  note: string;
}

export interface OtherSubjectUnit {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  topics: LessonTopic[];
  keyTakeaway: string;
  formula?: string;
}

export interface SubjectMeta {
  id: SubjectId;
  shortLabel: string;
  brandTitle: string;
  brandSubtitle: string;
  fullTitle: string;
  description: string;
  accentBgClass: string;
  accentHoverBgClass: string;
  accentTextClass: string;
  accentContainerClass: string;
  accentBorderClass: string;
  progressStorageKey: string;
  units?: OtherSubjectUnit[];
}

export const EARTH_SPACE_UNITS: LessonUnit[] = [
  {
    id: 'unit-1',
    numberLabel: 'บทที่ 1',
    domainLabel: 'เอกภพวิทยา',
    accentTone: 'primary',
    category: 'cosmos',
    title: 'เอกภพและกาแล็กซี',
    description:
      'เจาะลึกทฤษฎีบิกแบง หลักฐานการขยายตัวของเอกภพ กฎของฮับเบิล และโครงสร้างของกาแล็กซีทางช้างเผือก',
    imageUrl: '/src/assets/images/unit_universe_1797916434225.jpg',
    imageAlt: 'ภาพประกอบบทที่ 1 เอกภพและกาแล็กซี',
    topics: [
      { id: 'u1-t1', label: 'กำเนิดเอกภพและวิวัฒนาการหลังบิกแบง' },
      { id: 'u1-t2', label: 'กฎฮับเบิล-เลอแมทร์ และการเลื่อนทางแดง (Redshift)' },
      { id: 'u1-t3', label: 'รังสีไมโครเวฟพื้นหลังของอวกาศ (CMB)' },
      { id: 'u1-t4', label: 'ประเภทของกาแล็กซีและทางช้างเผือก' },
    ],
    summaryPoints: [
      'ทฤษฎีบิกแบงอธิบายว่าเอกภพขยายตัวจากจุดที่มีความหนาแน่นและอุณหภูมิสูงมากเมื่อ 13.8 พันล้านปีก่อน',
      'กฎฮับเบิล-เลอแมทร์: v = H₀d กาแล็กซียิ่งอยู่ไกล ยิ่งเคลื่อนที่ถอยห่างเร็วขึ้น (สังเกตจากการเลื่อนทางแดง Redshift)',
      'รังสีไมโครเวฟพื้นหลัง (CMB) มีอุณหภูมิเฉลี่ยปัจจุบัน 2.73 K เป็นหลักฐานสำคัญของการเย็นตัวหลังบิกแบง',
    ],
    formulaLabel: 'สมการ/ค่าสำคัญที่ควรจำ',
    formula: 'v = H₀ × d',
    examTip: 'ระวังหน่วยของ d (Mpc) และ H₀ ≈ 70 km/s/Mpc เมื่อคำนวณความเร็วถอยห่างของกาแล็กซี',
    secondaryAction: { type: 'timeline', label: 'ดูเส้นเวลาเอกภพ' },
    quiz: {
      question: 'หลักฐานใดยืนยันว่าเอกภพเคยมีอุณหภูมิสูงมากในอดีตและกำลังเย็นตัวลง?',
      options: [
        'การเกิดพายุสุริยะบนดวงอาทิตย์',
        'รังสีไมโครเวฟพื้นหลังของอวกาศ (CMB) ที่อุณหภูมิ 2.73 K',
        'วงโคจรวงรีของดาวเคราะห์ชั้นใน',
      ],
      correctIndex: 1,
      explanation: 'CMB คือโฟตอนที่หลุดพ้นหลังยุคจับตัวเป็นอะตอม (380,000 ปีหลังบิกแบง) และถูกยืดคลื่นจนเหลืออุณหภูมิเฉลี่ย 2.73 K ในปัจจุบัน',
    },
  },
  {
    id: 'unit-2',
    numberLabel: 'บทที่ 2',
    domainLabel: 'ฟิสิกส์ดาราศาสตร์',
    accentTone: 'primary',
    category: 'cosmos',
    title: 'ดาวฤกษ์และวิวัฒนาการ',
    description:
      'ความสัมพันธ์ระหว่างสี อุณหภูมิผิว ความส่องสว่าง โชติมาตร และเส้นทางชีวิตดาวฤกษ์บนแผนภาพ H-R',
    imageUrl: '/src/assets/images/unit_stars_1797916435043.jpg',
    imageAlt: 'ภาพประกอบบทที่ 2 ดาวฤกษ์และวิวัฒนาการ',
    topics: [
      { id: 'u2-t1', label: 'สมบัติของดาวฤกษ์: สี อุณหภูมิผิว และสเปกตรัม' },
      { id: 'u2-t2', label: 'โชติมาตรปรากฏ (m) และโชติมาตรสัมบูรณ์ (M)' },
      { id: 'u2-t3', label: 'การอ่านแผนภาพเฮิร์ตสปรุง-รัสเซลล์ (H-R Diagram)' },
      { id: 'u2-t4', label: 'จุดจบของดาวฤกษ์: ดาวแคระขาว ดาวนิวตรอน และหลุมดำ' },
    ],
    summaryPoints: [
      'สีของดาวฤกษ์บอกอุณหภูมิผิวตามลำดับสเปกตรัม O B A F G K M (น้ำเงินร้อนสุด → แดงเย็นสุด)',
      'โชติมาตรปรากฏ (m) วัดความสว่างที่เห็นจากโลก ส่วนโชติมาตรสัมบูรณ์ (M) วัดที่ระยะมาตรฐาน 10 พาร์เซก',
      'มวลตั้งต้นของดาวฤกษ์กำหนดจุดจบ: มวลน้อย/ปานกลางจบเป็นดาวแคระขาว มวลมากเกิดซูเปอร์โนวาเป็นดาวนิวตรอนหรือหลุมดำ',
    ],
    formulaLabel: 'สมการ/ค่าสำคัญที่ควรจำ',
    formula: 'm − M = 5 log(d / 10)',
    examTip: 'จำง่ายๆ ว่ายิ่งค่าโชติมาตร (m หรือ M) น้อยหรือติดลบ ดาวฤกษ์ดวงนั้นยิ่งสว่างมาก',
    secondaryAction: { type: 'hr', label: 'เปิดแผนภาพ H-R' },
    quiz: {
      question: 'หากดาวฤกษ์มีโชติมาตรปรากฏ m = +1.0 และโชติมาตรสัมบูรณ์ M = +1.0 ดาวดวงนี้อยู่ห่างจากโลกเท่าใด?',
      options: ['1 พาร์เซก', '10 พาร์เซก', '100 พาร์เซก'],
      correctIndex: 1,
      explanation: 'เมื่อ m − M = 0 จะได้ 5 log(d/10) = 0 ดังนั้น d/10 = 1 จึงได้ระยะทาง d = 10 พาร์เซก',
    },
  },
  {
    id: 'unit-3',
    numberLabel: 'บทที่ 3',
    domainLabel: 'กลศาสตร์วงโคจร',
    accentTone: 'primary',
    category: 'solar',
    title: 'ระบบสุริยะและการโคจร',
    description:
      'ทฤษฎีกำเนิดระบบสุริยะ กฎการเคลื่อนที่ของดาวเคราะห์ของเคปเลอร์ทั้ง 3 ข้อ และเขตเอื้ออาศัยได้รอบดาวฤกษ์',
    imageUrl: '/src/assets/images/unit_solar_1797916434741.jpg',
    imageAlt: 'ภาพประกอบบทที่ 3 ระบบสุริยะและการโคจร',
    topics: [
      { id: 'u3-t1', label: 'กำเนิดระบบสุริยะและแถบดาวเคราะห์หิน–แก๊ส' },
      { id: 'u3-t2', label: 'กฎข้อที่ 1–3 ของเคปเลอร์ (T² ∝ a³)' },
      { id: 'u3-t3', label: 'เขตเอื้ออาศัยได้ (Habitable Zone) และน้ำในสถานะของเหลว' },
      { id: 'u3-t4', label: 'โครงสร้างดวงอาทิตย์และพายุสุริยะที่กระทบโลก' },
    ],
    summaryPoints: [
      'กฎข้อที่ 1 ของเคปเลอร์: ดาวเคราะห์โคจรรอบดวงอาทิตย์เป็นวงรี โดยมีดวงอาทิตย์อยู่ที่โฟกัสจุดหนึ่ง',
      'กฎข้อที่ 2: เส้นรัศมีกวาดพื้นที่เท่ากันในเวลาเท่ากัน (ใกล้ดวงอาทิตย์โคจรเร็ว ไกลดวงอาทิตย์โคจรช้า)',
      'กฎข้อที่ 3: กำลังสองของคาบโคจรแปรผันตรงกับกำลังสามของระยะกึ่งแกนเอก (T² ∝ a³)',
    ],
    formulaLabel: 'สมการ/ค่าสำคัญที่ควรจำ',
    formula: 'T² = a³ (หน่วยปี และ AU)',
    examTip: 'ในระบบสุริยะสามารถใช้ T² = a³ ได้ทันทีเมื่อคาบโคจร T มีหน่วยเป็นปีโลก และระยะ a เป็นหน่วยดาราศาสตร์ (AU)',
    secondaryAction: { type: 'kepler', label: 'เปิดจำลองวงโคจร' },
    quiz: {
      question: 'หากดาวเคราะห์สมมติดวงหนึ่งโคจรรอบดวงอาทิตย์ที่ระยะกึ่งแกนเอก a = 4 AU จะมีคาบโคจรประมาณกี่ปี?',
      options: ['4 ปี', '8 ปี', '16 ปี'],
      correctIndex: 1,
      explanation: 'จาก T² = a³ = 4³ = 64 ดังนั้น T = √64 = 8 ปี',
    },
  },
  {
    id: 'unit-4',
    numberLabel: 'บทที่ 4',
    domainLabel: 'โลกและเทคโนโลยี',
    accentTone: 'tertiary',
    category: 'tech',
    title: 'เทคโนโลยีอวกาศและการประยุกต์ใช้',
    description:
      'การสังเกตการณ์ผ่านกล้องโทรทรรศน์ช่วงคลื่นต่างๆ ความเร็วหลุดพ้น และระบบดาวเทียมเพื่อการสำรวจโลก',
    imageUrl: '/src/assets/images/unit_space_tech_1797916436903.jpg',
    imageAlt: 'ภาพประกอบบทที่ 4 เทคโนโลยีอวกาศและการประยุกต์ใช้',
    topics: [
      { id: 'u4-t1', label: 'กล้องโทรทรรศน์แสงขาว วิทยุ และอวกาศ (JWST)' },
      { id: 'u4-t2', label: 'ความเร็วโคจรและความเร็วหลุดพ้นจากแรงโน้มถ่วง' },
      { id: 'u4-t3', label: 'วงโคจรดาวเทียม LEO, MEO และวงโคจรค้างฟ้า (GEO)' },
      { id: 'u4-t4', label: 'การประยุกต์ใช้ภาพถ่ายดาวเทียมและระบบ GPS บนโลก' },
    ],
    summaryPoints: [
      'กล้องโทรทรรศน์อวกาศ (เช่น Hubble, JWST) ช่วยหลีกเลี่ยงการรบกวนและดูดกลืนแสงของชั้นบรรยากาศโลก',
      'ความเร็วหลุดพ้นจากผิวโลก (Escape Velocity) มีค่าประมาณ 11.2 km/s',
      'ดาวเทียมค้างฟ้า (GEO) อยู่ที่ระดับความสูง ~35,786 km คาบโคจรเท่ากับการหมุนรอบตัวเองของโลก (24 ชม.)',
    ],
    formulaLabel: 'สมการ/ค่าสำคัญที่ควรจำ',
    formula: 'v_esc = √(2GM / R)',
    examTip: 'แยกให้ชัดระหว่างดาวเทียมสำรวจทรัพยากร (LEO วงโคจรต่ำใกล้ขั้วโลก) กับดาวเทียมสื่อสาร/อุตุนิยมวิทยา (GEO เหนือเส้นศูนย์สูตร)',
    secondaryAction: { type: 'kepler-circular', label: 'จำลองวงโคจรกลม' },
    quiz: {
      question: 'เหตุใดกล้องโทรทรรศน์อวกาศเจมส์ เวบบ์ (JWST) จึงต้องส่งไปปฏิบัติงานที่ตำแหน่ง L2 ในอวกาศ?',
      options: [
        'เพื่อหลีกเลี่ยงการดูดกลืนรังสีอินฟราเรดและความร้อนจากบรรยากาศโลก',
        'เพื่อเพิ่มกำลังขยายด้วยแรงโน้มถ่วงของดวงจันทร์ตลอดเวลา',
        'เพื่อให้โคจรค้างฟ้าเหนือประเทศไทยได้ 24 ชั่วโมง',
      ],
      correctIndex: 0,
      explanation: 'บรรยากาศโลกดูดกลืนคลื่นอินฟราเรดและแผ่ความร้อนรบกวน ตำแหน่ง L2 ทำให้ JWST รักษาอุณหภูมิต่ำมากและสังเกตกาแล็กซีแรกเริ่มได้ชัดเจน',
    },
  },
];

export const COSMIC_TIMELINE_EPOCHS: TimelineEpoch[] = [
  {
    id: 0,
    timeLabel: 't = 10⁻⁵ วินาที',
    title: 'บิกแบงและควาร์ก',
    summary: 'เอกภพเริ่มขยายตัวและเย็นลง เกิดโปรตอนและนิวตรอน',
    tone: 'primary',
    examFocus:
      'หลักฐานสนับสนุนทฤษฎีบิกแบง 2 ประการหลัก คือ การขยายตัวของเอกภพ (กฎฮับเบิล-เลอแมทร์) และรังสีไมโครเวฟพื้นหลังของอวกาศ (CMB)',
    unitId: 'unit-1',
    unitCtaLabel: 'อ่านบทที่ 1 →',
  },
  {
    id: 1,
    timeLabel: 't = 380,000 ปี',
    title: 'รังสี CMB และอะตอมแรก',
    summary: 'โฟตอนหลุดพ้นเป็นรังสีไมโครเวฟพื้นหลัง (2.73 K)',
    tone: 'primary',
    examFocus:
      'เมื่อเอกภพเย็นลงเหลือประมาณ 3,000 K อิเล็กตรอนรวมตัวกับโปรตอนเป็นอะตอมไฮโดรเจน ทำให้แสงเดินทางได้อิสระ เกิดเป็นรังสี CMB ที่วัดได้ในปัจจุบันที่ 2.73 K',
    unitId: 'unit-1',
    unitCtaLabel: 'อ่านบทที่ 1 →',
  },
  {
    id: 2,
    timeLabel: 't = 4.6 พันล้านปีก่อน',
    title: 'กำเนิดระบบสุริยะ',
    summary: 'เนบิวลาสุริยะยุบตัวเป็นดวงอาทิตย์และดาวเคราะห์ 8 ดวง',
    tone: 'primary',
    examFocus:
      'เนบิวลาสุริยะหมุนและแบนเป็นจาน ดาวเคราะห์ชั้นใน (หิน) ก่อตัวใกล้อุณหภูมิสูง ส่วนดาวเคราะห์ชั้นนอก (แก๊ส/น้ำแข็ง) ก่อตัวนอกเส้นน้ำแข็ง (Frost Line)',
    unitId: 'unit-3',
    unitCtaLabel: 'อ่านบทที่ 3 →',
  },
  {
    id: 3,
    timeLabel: 'ปัจจุบัน (13.8 พันล้านปี)',
    title: 'ยุคสำรวจอวกาศ',
    summary: 'กล้อง JWST ดาวเทียมวงโคจร และภารกิจสำรวจดาวอังคาร',
    tone: 'tertiary',
    examFocus:
      'กล้องโทรทรรศน์อวกาศเจมส์ เวบบ์ (JWST) สังเกตในช่วงคลื่นอินฟราเรด ณ ตำแหน่งลากรางจ์ L2 เพื่อมองทะลุฝุ่นแก๊สและศึกษากาแล็กซีแรกเริ่ม',
    unitId: 'unit-4',
    unitCtaLabel: 'อ่านบทที่ 4 →',
  },
];

export const HR_STARS: HRStar[] = [
  {
    id: 'siriusB',
    buttonLabel: 'ดาวแคระขาว',
    cx: 145,
    cy: 182,
    temp: '25,200 K',
    lum: '0.056 L☉',
    spec: 'DA2 · ขาว',
    starColor: '#006399',
    ringColor: '#006399',
    note: 'ซิริอัส บี (Sirius B): แกนดาวที่หลงเหลือหลังดาวฤกษ์มวลน้อยจบชีวิต อุณหภูมิสูงมากแต่ขนาดเล็กจึงส่องสว่างรวมต่ำ',
  },
  {
    id: 'sun',
    buttonLabel: 'ดวงอาทิตย์ (G2V)',
    cx: 220,
    cy: 122,
    temp: '5,778 K',
    lum: '1.0 L☉',
    spec: 'G2 · เหลือง',
    starColor: '#780026',
    ringColor: '#780026',
    note: 'ดวงอาทิตย์: ดาวฤกษ์ในแถบลำดับหลัก (Main Sequence) ใช้ปฏิกิริยาเทอร์โมนิวเคลียร์หลอมไฮโดรเจนเป็นฮีเลียมที่แกนกลาง',
  },
  {
    id: 'betelgeuse',
    buttonLabel: 'ดาวยักษ์ใหญ่แดง',
    cx: 315,
    cy: 48,
    temp: '3,500 K',
    lum: '126,000 L☉',
    spec: 'M1 · แดง',
    starColor: '#9F1239',
    ringColor: '#9F1239',
    note: 'บีเทลจุส (Betelgeuse): อุณหภูมิผิวต่ำจึงเห็นเป็นสีแดง แต่รัศมีใหญ่โตมากจึงมีกำลังส่องสว่างสูงมหาศาล',
  },
  {
    id: 'rigel',
    buttonLabel: 'ดาวฤกษ์สีน้ำเงิน (O/B)',
    cx: 95,
    cy: 46,
    temp: '12,100 K',
    lum: '120,000 L☉',
    spec: 'B8 · น้ำเงินขาว',
    starColor: '#006399',
    ringColor: '#006399',
    note: 'ไรเจล (Rigel): ดาวยักษ์ใหญ่สีน้ำเงินมวลมาก เผาผลาญเชื้อเพลิงเร็วและมีอายุขัยสั้นกว่าดวงอาทิตย์หลายร้อยเท่า',
  },
];

export const SUBJECTS: SubjectMeta[] = [
  {
    id: 'earth-space',
    shortLabel: 'โลกและอวกาศ ม.6',
    brandTitle: 'ดาราวิทย์ ม.6',
    brandSubtitle: 'โลก ดาราศาสตร์ และอวกาศ',
    fullTitle: 'โลก ดาราศาสตร์ และอวกาศ ม.6',
    description:
      'ศูนย์รวมบทเรียนดาราศาสตร์และเอกภพวิทยา ตั้งแต่กำเนิดบิกแบง วิวัฒนาการดาวฤกษ์บนแผนภาพ H-R กลศาสตร์วงโคจรของเคปเลอร์ ไปจนถึงเทคโนโลยีสำรวจอวกาศยุคใหม่',
    accentBgClass: 'bg-primary',
    accentHoverBgClass: 'hover:bg-primary-container',
    accentTextClass: 'text-primary',
    accentContainerClass: 'bg-primary/10',
    accentBorderClass: 'border-primary/25',
    progressStorageKey: 'darawit_earth_space_progress',
  },
  {
    id: 'physics',
    shortLabel: 'ฟิสิกส์ ม.6',
    brandTitle: 'ฟิสิกส์ ม.6',
    brandSubtitle: 'คลื่นแม่เหล็กไฟฟ้าและนิวเคลียร์',
    fullTitle: 'ฟิสิกส์ ม.6',
    description:
      'สรุปบทเรียนสำคัญระดับชั้น ม.6 ครอบคลุมแม่เหล็กไฟฟ้า ไฟฟ้ากระแสสลับ คลื่นแม่เหล็กไฟฟ้า ฟิสิกส์อะตอม และฟิสิกส์นิวเคลียร์ พร้อมสมการออกสอบ',
    accentBgClass: 'bg-secondary',
    accentHoverBgClass: 'hover:opacity-90',
    accentTextClass: 'text-secondary',
    accentContainerClass: 'bg-secondary-container',
    accentBorderClass: 'border-secondary/30',
    progressStorageKey: 'darawit_physics_progress',
    units: [
      {
        id: 'phy-1',
        eyebrow: 'บทที่ 1 · แม่เหล็กและไฟฟ้า',
        title: 'แม่เหล็กและกระแสไฟฟ้า',
        description: 'แรงแม่เหล็กต่อประจุและลวดตัวนำ กฎการเหนี่ยวนำของฟาราเดย์ และกฎของเลนซ์',
        topics: [
          { id: 'p1-t1', label: 'แรงแม่เหล็กบนประจุเคลื่อนที่ (F = qvB sin θ)' },
          { id: 'p1-t2', label: 'กฎมือขวาและสนามแม่เหล็กจากลวดตัวนำ' },
          { id: 'p1-t3', label: 'กฎของฟาราเดย์และแรงเคลื่อนไฟฟ้าเหนี่ยวนำ' },
        ],
        keyTakeaway: 'แรงเคลื่อนไฟฟ้าเหนี่ยวนำเกิดขึ้นเมื่อฟลักซ์แม่เหล็กที่ตัดผ่านขดลวดมีการเปลี่ยนแปลงตามเวลา',
        formula: 'ε = −N (ΔΦ / Δt)',
      },
      {
        id: 'phy-2',
        eyebrow: 'บทที่ 2 · ไฟฟ้ากระแสสลับ',
        title: 'วงจรไฟฟ้ากระแสสลับ (AC)',
        description: 'ค่ารากกำลังสองเฉลี่ย (rms) ความต้านทานเชิงซ้อน (Z) และภาวะเรโซแนนซ์ในวงจร RLC',
        topics: [
          { id: 'p2-t1', label: 'ความสัมพันธ์ระหว่าง V_rms และ V_max' },
          { id: 'p2-t2', label: 'รีแอกแตนซ์ของตัวเหนี่ยวนำและตัวเก็บประจุ' },
          { id: 'p2-t3', label: 'กำลังไฟฟ้าเฉลี่ยและตัวประกอบกำลัง (cos φ)' },
        ],
        keyTakeaway: 'ที่ความถี่เรโซแนนซ์ ค่า X_L = X_C ทำให้ความต้านทานเชิงซ้อนต่ำสุดและกระแสไฟฟ้าสูงสุด',
        formula: 'V_rms = V_max / √2',
      },
      {
        id: 'phy-3',
        eyebrow: 'บทที่ 3 · ฟิสิกส์ยุคใหม่',
        title: 'ฟิสิกส์อะตอมและนิวเคลียร์',
        description: 'ปรากฏการณ์โฟโตอิเล็กทริก แบบจำลองอะตอมของโบร์ ครึ่งชีวิต และพลังงานยึดเหนี่ยว',
        topics: [
          { id: 'p3-t1', label: 'พลังงานโฟตอนและสมการโฟโตอิเล็กทริกของไอน์สไตน์' },
          { id: 'p3-t2', label: 'สเปกตรัมอะตอมไฮโดรเจนและระดับพลังงาน' },
          { id: 'p3-t3', label: 'กัมมันตภาพรังสี ครึ่งชีวิต และปฏิกิริยาฟิชชัน–ฟิวชัน' },
        ],
        keyTakeaway: 'อิเล็กตรอนหลุดจากผิวโลหะได้เมื่อความถี่แสงมากกว่าหรือเท่ากับความถี่ขีดเริ่ม',
        formula: 'E = hf = W₀ + E_k(max)',
      },
    ],
  },
  {
    id: 'civic-duty',
    shortLabel: 'หน้าที่พลเมือง ม.6',
    brandTitle: 'พลเมืองศึกษา ม.6',
    brandSubtitle: 'สิทธิ หน้าที่ และสังคมประชาธิปไตย',
    fullTitle: 'หน้าที่พลเมือง ม.6',
    description:
      'ทบทวนหลักการปกครองระบอบประชาธิปไตย การมีส่วนร่วมของพลเมือง ความเป็นไทย และการอยู่ร่วมกันในสังคมพหุวัฒนธรรม',
    accentBgClass: 'bg-tertiary',
    accentHoverBgClass: 'hover:opacity-90',
    accentTextClass: 'text-tertiary',
    accentContainerClass: 'bg-tertiary-container',
    accentBorderClass: 'border-tertiary/30',
    progressStorageKey: 'darawit_civic_progress',
    units: [
      {
        id: 'cv-1',
        eyebrow: 'หน่วยที่ 1 · ความเป็นพลเมือง',
        title: 'วิถีประชาธิปไตยและการมีส่วนร่วม',
        description: 'การใช้สิทธิและเสรีภาพควบคู่ความรับผิดชอบต่อส่วนรวมตามกรอบรัฐธรรมนูญ',
        topics: [
          { id: 'c1-t1', label: 'บทบาทหน้าที่ของพลเมืองดีในชุมชนและประเทศ' },
          { id: 'c1-t2', label: 'กระบวนการรับฟังความคิดเห็นและเคารพเสียงข้างมาก' },
          { id: 'c1-t3', label: 'การป้องกันและแก้ไขความขัดแย้งด้วยสันติวิธี' },
        ],
        keyTakeaway: 'พลเมืองเข้มแข็งยึดหลักสิทธิ หน้าที่ ความเสมอภาค และการรับผิดชอบต่อผลกระทบส่วนรวม',
      },
      {
        id: 'cv-2',
        eyebrow: 'หน่วยที่ 2 · สังคมและวัฒนธรรม',
        title: 'ความหลากหลายทางวัฒนธรรมและจิตสาธารณะ',
        description: 'การเปิดรับความแตกต่างและการอนุรักษ์ภูมิปัญญาท้องถิ่นอย่างสร้างสรรค์',
        topics: [
          { id: 'c2-t1', label: 'การอยู่ร่วมกันอย่างเคารพศักดิ์ศรีความเป็นมนุษย์' },
          { id: 'c2-t2', label: 'การสืบสานมารยาทไทยและภูมิปัญญาร่วมสมัย' },
          { id: 'c2-t3', label: 'โครงการจิตสาธารณะระดับโรงเรียน' },
        ],
        keyTakeaway: 'ความเข้าใจพหุวัฒนธรรมช่วยลดอคติและเสริมสร้างความสมานฉันท์ในสังคม',
      },
    ],
  },
  {
    id: 'anti-corruption',
    shortLabel: 'ต้านทุจริตศึกษา ม.6',
    brandTitle: 'ต้านทุจริต ม.6',
    brandSubtitle: 'ความซื่อสัตย์สุจริตและธรรมาภิบาล',
    fullTitle: 'ต้านทุจริตศึกษา ม.6',
    description:
      'เรียนรู้การคิดแยกแยะระหว่างผลประโยชน์ส่วนตนและผลประโยชน์ส่วนรวม ความละอายและความไม่ทนต่อการทุจริตในทุกระดับ',
    accentBgClass: 'bg-secondary',
    accentHoverBgClass: 'hover:opacity-90',
    accentTextClass: 'text-on-secondary-container',
    accentContainerClass: 'bg-secondary-container',
    accentBorderClass: 'border-secondary/30',
    progressStorageKey: 'darawit_anticorr_progress',
    units: [
      {
        id: 'ac-1',
        eyebrow: 'หน่วยที่ 1 · ระบบคิดฐานสอง',
        title: 'ผลประโยชน์ส่วนตนกับส่วนรวม',
        description: 'ฝึกวิเคราะห์กรณีศึกษาเพื่อตัดสินใจบนพื้นฐานของความโปร่งใสและเป็นธรรม',
        topics: [
          { id: 'a1-t1', label: 'แยกแยะผลประโยชน์ทับซ้อนในชีวิตประจำวัน' },
          { id: 'a1-t2', label: 'โมเดล STRONG: จิตพอเพียงต้านทุจริต' },
          { id: 'a1-t3', label: 'การตรวจสอบข้อมูลและงบประมาณกิจกรรมโรงเรียน' },
        ],
        keyTakeaway: 'ความโปร่งใสเริ่มต้นจากการไม่ยอมรับสิทธิพิเศษที่กระทบความยุติธรรมของผู้อื่น',
      },
    ],
  },
  {
    id: 'guidance',
    shortLabel: 'กิจกรรมแนะแนว ม.6',
    brandTitle: 'แนะแนว ม.6',
    brandSubtitle: 'วางแผนศึกษาต่อและเส้นทางอาชีพ',
    fullTitle: 'กิจกรรมแนะแนว ม.6',
    description:
      'เช็กลิสต์เตรียมตัวสมัครเรียนต่อระดับอุดมศึกษา (TCAS) การจัดทำแฟ้มสะสมผลงาน (Portfolio) และทักษะจัดการความเครียดก่อนสอบ',
    accentBgClass: 'bg-guidance',
    accentHoverBgClass: 'hover:opacity-90',
    accentTextClass: 'text-guidance',
    accentContainerClass: 'bg-guidance-container',
    accentBorderClass: 'border-guidance/30',
    progressStorageKey: 'darawit_guidance_progress',
    units: [
      {
        id: 'gd-1',
        eyebrow: 'ช่วงเตรียมความพร้อม · ม.6',
        title: 'วางแผน TCAS และ Portfolio',
        description: 'รวบรวมเกียรติบัตร โครงงาน และตั้งเป้าหมายคณะที่สอดคล้องกับความถนัด',
        topics: [
          { id: 'g1-t1', label: 'คัดเลือกสาขาและตรวจสอบเกณฑ์คะแนนแต่ละรอบ' },
          { id: 'g1-t2', label: 'จัดหน้าแฟ้มสะสมผลงานไม่เกิน 10 หน้า' },
          { id: 'g1-t3', label: 'วางตารางทบทวนรายวิชาหลักและเวลาพักผ่อน' },
        ],
        keyTakeaway: 'Portfolio ที่ดีเน้นผลงานที่เชื่อมโยงกับสาขาที่สมัครและเล่าบทบาทจริงของผู้เรียน',
      },
    ],
  },
  {
    id: 'community-service',
    shortLabel: 'บำเพ็ญประโยชน์ ม.6',
    brandTitle: 'บำเพ็ญประโยชน์ ม.6',
    brandSubtitle: 'กิจกรรมพัฒนาผู้เรียนเพื่อส่วนรวม',
    fullTitle: 'บำเพ็ญประโยชน์ ม.6',
    description:
      'บันทึกชั่วโมงและแนวทางจัดกิจกรรมจิตอาสาเพื่อพัฒนาโรงเรียนและชุมชนรอบข้างอย่างต่อเนื่อง',
    accentBgClass: 'bg-service',
    accentHoverBgClass: 'hover:opacity-90',
    accentTextClass: 'text-service',
    accentContainerClass: 'bg-service-container',
    accentBorderClass: 'border-service/30',
    progressStorageKey: 'darawit_service_progress',
    units: [
      {
        id: 'sv-1',
        eyebrow: 'กิจกรรมภาคเรียนปัจจุบัน',
        title: 'บันทึกภารกิจจิตอาสา',
        description: 'วางแผน ลงมือปฏิบัติ และสรุปผลการเรียนรู้จากกิจกรรมเพื่อส่วนรวม',
        topics: [
          { id: 's1-t1', label: 'สำรวจความต้องการของโรงเรียนหรือชุมชน' },
          { id: 's1-t2', label: 'ร่วมกิจกรรมคัดแยกขยะและดูแลสิ่งแวดล้อม' },
          { id: 's1-t3', label: 'จัดทำสรุปภาพกิจกรรมและถอดบทเรียน' },
        ],
        keyTakeaway: 'บันทึกหลักฐานวัน เวลา และบทบาทการทำงานให้ครบถ้วนเพื่อใช้ยืนยันผลกิจกรรมพัฒนาผู้เรียน',
      },
    ],
  },
  {
    id: 'academic-clubs',
    shortLabel: 'ชุมนุมวิชาการ ม.6',
    brandTitle: 'ชุมนุมวิชาการ ม.6',
    brandSubtitle: 'โครงงานและกิจกรรมเสริมทักษะ',
    fullTitle: 'ชุมนุมวิชาการ ม.6',
    description:
      'รวมกิจกรรมชุมนุมดาราศาสตร์ ฟิสิกส์ และวิทยาศาสตร์ เพื่อฝึกตั้งคำถาม ทดลอง และนำเสนอผลงานทางวิชาการ',
    accentBgClass: 'bg-club',
    accentHoverBgClass: 'hover:opacity-90',
    accentTextClass: 'text-club',
    accentContainerClass: 'bg-club-container',
    accentBorderClass: 'border-club/30',
    progressStorageKey: 'darawit_club_progress',
    units: [
      {
        id: 'cl-1',
        eyebrow: 'โครงงานประจำภาคเรียน',
        title: 'ชุมนุมดาราศาสตร์และสังเกตการณ์ท้องฟ้า',
        description: 'ฝึกใช้แผนที่ดาว ตั้งกล้องโทรทรรศน์ และบันทึกผลการสังเกตกลุ่มดาวตามฤดูกาล',
        topics: [
          { id: 'cl1-t1', label: 'ตั้งค่าฐานและเล็งเป้าหมายด้วยกล้องดูดาวเบื้องต้น' },
          { id: 'cl1-t2', label: 'บันทึกตำแหน่งดวงจันทร์และดาวเคราะห์ช่วงหัวค่ำ' },
          { id: 'cl1-t3', label: 'นำเสนอโปสเตอร์ความรู้ในงานสัปดาห์วิทยาศาสตร์' },
        ],
        keyTakeaway: 'การบันทึกเวลาและสภาพท้องฟ้าทุกครั้งช่วยให้เปรียบเทียบผลการสังเกตได้อย่างแม่นยำ',
      },
    ],
  },
  {
    id: 'public-service',
    shortLabel: 'เพื่อสังคมฯ ม.6',
    brandTitle: 'เพื่อสังคมฯ ม.6',
    brandSubtitle: 'กิจกรรมเพื่อสังคมและสาธารณประโยชน์',
    fullTitle: 'กิจกรรมเพื่อสังคมและสาธารณประโยชน์ ม.6',
    description:
      'ติดตามเกณฑ์ชั่วโมงกิจกรรมเพื่อสังคม โครงการพี่ติวน้อง และแผนการส่งหลักฐานรับรองผลก่อนจบการศึกษา',
    accentBgClass: 'bg-social',
    accentHoverBgClass: 'hover:opacity-90',
    accentTextClass: 'text-social',
    accentContainerClass: 'bg-social-container',
    accentBorderClass: 'border-social/30',
    progressStorageKey: 'darawit_social_progress',
    units: [
      {
        id: 'ps-1',
        eyebrow: 'การรับรองผลกิจกรรม',
        title: 'โครงการสื่อการเรียนรู้แบ่งปันรุ่นน้อง',
        description: 'จัดทำสรุปบทเรียนหรือช่วยติววิชาวิทยาศาสตร์ให้รุ่นน้องในโรงเรียน',
        topics: [
          { id: 'ps1-t1', label: 'วางแผนหัวข้อสรุปและออกแบบแบบฝึกหัด' },
          { id: 'ps1-t2', label: 'ดำเนินกิจกรรมแลกเปลี่ยนเรียนรู้ในคาบชุมนุม' },
          { id: 'ps1-t3', label: 'ส่งสมุดบันทึกชั่วโมงให้ครูที่ปรึกษาลงนามรับรอง' },
        ],
        keyTakeaway: 'ตรวจสอบเกณฑ์ชั่วโมงสะสมของแต่ละระดับชั้นให้ครบก่อนกำหนดส่งงานปลายภาค',
      },
    ],
  },
];
