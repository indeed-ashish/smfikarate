import heroSenseiImg from '../assets/images/hero_sensei_ember_1796574241082.jpg';
import programKidsAdultsImg from '../assets/images/program_kids_adults_1796574243401.jpg';
import programPrivateCoachingImg from '../assets/images/program_private_coaching_1796574241581.jpg';
import programWomenDefenseImg from '../assets/images/program_women_defense_1796574242139.jpg';
import dojoAcademySeminarImg from '../assets/images/dojo_academy_seminar_1796574243704.jpg';
import closingKarateSilhouetteImg from '../assets/images/closing_karate_silhouette_1796574244034.jpg';

export function publicAsset(relativePath: string): string {
  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}${relativePath.replace(/^\/+/, '')}`;
}

export interface ProgramCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
  highlights: string[];
  audience: string;
}

export interface DisciplinePillar {
  kicker: string;
  title: string;
  description: string;
  ctaLabel: string;
  targetProgram: string;
}

export interface CurriculumItem {
  label: string;
  category: 'Kihon' | 'Kata' | 'Kumite';
  detail: string;
}

export interface GalleryItem {
  id: string;
  category: 'Achievements' | 'Championships' | 'Blackbelts';
  date: string;
  title: string;
  location: string;
  image: string;
  alt: string;
}

export interface FaqItem {
  num: string;
  question: string;
  answer: string;
}

export interface DojoLocation {
  name: string;
  area: string;
  schedule: string;
  focus: string;
}

export const HERO_IMAGE = heroSenseiImg;
export const SEMINAR_IMAGE = dojoAcademySeminarImg;
export const CLOSING_SILHOUETTE_IMAGE = closingKarateSilhouetteImg;
export const SENSEI_PORTRAIT_IMAGE = publicAsset('dojo-images/sensei-vijay.jpg');
export const FOUNDER_ARENA_IMAGE = publicAsset('dojo-images/training-2.jpg');

export const CORE_PROGRAMS: ProgramCard[] = [
  {
    id: 'kids-adults',
    title: 'Adults & Kids',
    subtitle: 'Foundations & Belt Pathway',
    description:
      'Structured Shotokan karate batches for children and adults. Master foundational stances, blocks, strikes, kata, and respectful dojo discipline at your own pace.',
    image: programKidsAdultsImg,
    alt: 'Shotokan karate instructor guiding kids and adult students in crisp white gis inside a sunlit dojo',
    highlights: [
      'Traditional Kihon, Kata & Kumite',
      'Age-grouped batches for beginners & advanced students',
      'Kyu-to-Dan belt examinations & tournament prep',
    ],
    audience: 'Children (5+ yrs) & Adults',
  },
  {
    id: 'private-home',
    title: 'Private Coaching',
    subtitle: '1-on-1 & Home Training',
    description:
      'Focused individual coaching at our Central Delhi dojo or through structured home training sessions—tailored for rapid technique refinement, flexibility, and personal goals.',
    image: programPrivateCoachingImg,
    alt: 'Senior black belt instructor refining a practitioner stance during one-on-one Shotokan coaching',
    highlights: [
      'Personalized attention from senior black-belt coaches',
      'Flexible morning or evening home & dojo schedules',
      'Dedicated kata polish & national referee feedback',
    ],
    audience: 'Beginners, Busy Professionals & Kids Home Training',
  },
  {
    id: 'women-defence',
    title: "Women's Defence",
    subtitle: 'Self-Defence & Conditioning',
    description:
      'Practical self-defence, situational awareness, cardio conditioning, and mobility training built to instill everyday confidence and physical strength.',
    image: programWomenDefenseImg,
    alt: 'Woman practicing defensive strike and pad work with an instructor in a bright training hall',
    highlights: [
      'Real-world situational awareness & escape mechanics',
      'High-energy cardio & core flexibility conditioning',
      'Supportive training environment for all fitness levels',
    ],
    audience: 'Women & Teen Girls',
  },
];

export const ALL_SPECIALIZED_PROGRAMS: string[] = [
  'Karate Classes for Adults & Kids',
  'Traditional Shotokan Karate',
  'Private Karate Coaching',
  'Home Training & Kids Batches',
  "Women's Fitness & Self-Defence",
  'Practical Self-Defence Classes',
  'Cardio & Endurance Conditioning',
  'Physical Exercise & Strength',
  'Health & Holistic Fitness',
  'Flexibility & Mobility Training',
];

export const CREDENTIALS = [
  {
    title: '6th Dan Black Belt',
    caption: 'Traditional Shotokan Mastery',
    detail: 'Recognized senior rank in Shotokan Karate-Do with deep mastery of kata, kihon, and kumite.',
  },
  {
    title: 'Grade A National Referee',
    caption: 'Certified Tournament Official',
    detail: 'Official Grade A National Karate Referee mentoring students under authentic competition rules.',
  },
  {
    title: '16+ Years Teaching',
    caption: 'Central Delhi Legacy',
    detail: 'Over sixteen years guiding beginners, families, and state & national medalists across Delhi.',
  },
];

export const DISCIPLINE_PILLARS: DisciplinePillar[] = [
  {
    kicker: 'Traditional Form',
    title: 'Shotokan Karate',
    description:
      'Rooted in discipline, respect, and self-improvement. Students build sharp stances, crisp punches, kicks, and blocks before advancing through traditional kata and controlled sparring.',
    ctaLabel: 'Explore Karate Classes',
    targetProgram: 'Karate Classes for Adults & Kids',
  },
  {
    kicker: 'Conditioning & Mobility',
    title: 'Fitness & Flexibility',
    description:
      'Every session blends martial technique with structured cardio exercise, physical conditioning, and deep flexibility work—improving stamina, posture, and everyday vitality.',
    ctaLabel: 'Explore Fitness Tracks',
    targetProgram: 'Cardio & Endurance Conditioning',
  },
  {
    kicker: 'Competitive Pathway',
    title: 'Tournament Coaching',
    description:
      'Guided directly by a state & national medalist and Grade A National Referee, dedicated students prepare systematically for district, state, national, and international championships.',
    ctaLabel: 'Book Assessment Session',
    targetProgram: 'Traditional Shotokan Karate',
  },
];

export const CURRICULUM_ITEMS: CurriculumItem[] = [
  { label: 'Kihon Basics', category: 'Kihon', detail: 'Precision punches, blocks, and low stances.' },
  { label: 'Zenkutsu-Dachi', category: 'Kihon', detail: 'Front stance power and hip alignment.' },
  { label: 'Oi-Zuki & Gyaku-Zuki', category: 'Kihon', detail: 'Lunge and reverse punch timing.' },
  { label: 'Mae-Geri & Yoko-Geri', category: 'Kihon', detail: 'Snapping front and side thrust kicks.' },
  { label: 'Mawashi-Geri', category: 'Kihon', detail: 'Roundhouse kick balance and speed.' },
  { label: 'Age-Uke & Gedan-Barai', category: 'Kihon', detail: 'Rising and downward defensive blocks.' },
  { label: 'Heian Shodan – Godan', category: 'Kata', detail: 'Foundational five-part Shotokan forms.' },
  { label: 'Tekki Shodan', category: 'Kata', detail: 'Kiba-dachi lateral power and close defense.' },
  { label: 'Bassai-Dai', category: 'Kata', detail: 'Dynamic strength and hip rotation kata.' },
  { label: 'Kanku-Dai', category: 'Kata', detail: 'Signature expansive Shotokan master form.' },
  { label: 'Empi & Jion', category: 'Kata', detail: 'Advanced black-belt rhythm and focus.' },
  { label: 'Gohon Kumite', category: 'Kumite', detail: 'Five-step structured sparring distance.' },
  { label: 'Jiyu Ippon Kumite', category: 'Kumite', detail: 'Semi-free one-step tactical engagement.' },
  { label: 'WKF Shiai Sparring', category: 'Kumite', detail: 'Competition scoring and ring strategy.' },
  { label: 'Self-Defence Escapes', category: 'Kumite', detail: 'Practical releases and close-range safety.' },
  { label: 'Cardio & Flexibility', category: 'Kihon', detail: 'Joint mobility, core endurance, and agility.' },
];

export const DOJO_LOCATIONS: DojoLocation[] = [
  {
    name: 'Mandir Marg Main Dojo',
    area: 'J-Block, Mandir Marg, New Delhi 110001',
    schedule: 'Morning & Evening Batches · Mon–Sat',
    focus: 'Kids, Adults, Black Belt & Tournament Prep',
  },
  {
    name: 'Karol Bagh Training Centre',
    area: 'Karol Bagh, Central Delhi',
    schedule: 'Evening & Weekend Batches',
    focus: 'Shotokan Foundations, Kids & Fitness',
  },
  {
    name: 'Connaught Place & Chawri Bazar',
    area: 'Central Delhi & Home Coaching',
    schedule: 'Flexible Private & Group Slots',
    focus: "Women's Self-Defence & Home Training",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'championship-2024',
    category: 'Championships',
    date: 'April 2024 · Talkatora Stadium',
    title: 'All India Shotokan Karate Championship medalists with Shihan Vijay Kumar',
    location: 'New Delhi',
    image: publicAsset('dojo-images/training-3.jpg'),
    alt: 'Shihan Vijay Kumar standing with young Shotokan karate medal winners at the All India Championship',
  },
  {
    id: 'national-podium',
    category: 'Achievements',
    date: 'Championship Podium · New Delhi',
    title: 'State & National medal winners trained under Grade A National Referee guidance',
    location: 'New Delhi',
    image: publicAsset('dojo-images/training-2.jpg'),
    alt: 'Shihan Vijay Kumar in official referee blazer alongside a young karateka holding her championship medal',
  },
  {
    id: 'merit-trophy',
    category: 'Achievements',
    date: '2023 Championship · Gold & Merit',
    title: 'Junior division champion earning dual gold medals and Certificate of Merit',
    location: 'New Delhi',
    image: publicAsset('dojo-images/achievement-6.jpg'),
    alt: 'Young Shotokan student holding championship gold medals, trophy, and Certificate of Merit',
  },
  {
    id: 'diocesan-medals',
    category: 'Championships',
    date: 'Inter-School Championship',
    title: 'Orange-belt prodigy awarded dual championship medals by Shihan Vijay Kumar',
    location: 'Central Delhi',
    image: publicAsset('dojo-images/training-1.jpg'),
    alt: 'Shihan Vijay Kumar presenting two medals to a young karate student on stage',
  },
  {
    id: 'blackbelt-kata-1',
    category: 'Blackbelts',
    date: 'Black Belt Grading · Shotokan',
    title: 'Senior student demonstrating disciplined open-hand kata block and kiba-dachi stance',
    location: 'Mandir Marg Dojo',
    image: publicAsset('dojo-images/blackbelt-1.jpg'),
    alt: 'Black belt student executing a traditional Shotokan karate stance and shuto block',
  },
  {
    id: 'blackbelt-kata-2',
    category: 'Blackbelts',
    date: 'Black Belt Grading · Kihon',
    title: 'High rising block and reverse punch form in traditional Shotokan examination',
    location: 'Mandir Marg Dojo',
    image: publicAsset('dojo-images/blackbelt-2.jpg'),
    alt: 'Black belt student performing age-uke rising block in deep karate stance',
  },
];

export const STUDENT_TESTIMONIALS = [
  {
    name: 'Nisha Mishra',
    location: 'New Delhi · Parent & Adult Learner',
    quote:
      'Joining the karate classes for both myself and my kids has been incredible. My children have gained confidence, discipline, and self-defence skills, while I improved my flexibility and fitness.',
  },
  {
    name: 'Aman Tyagi',
    location: 'New Delhi · Private Coaching',
    quote:
      'Private karate classes made a world of difference in my martial arts journey. The personalized attention helped me progress at my own pace with stronger mobility and confidence.',
  },
  {
    name: 'Ritika Saini',
    location: 'New Delhi · Women’s Fitness & Self-Defence',
    quote:
      "The combination of physical exercise, cardio, and self-defence training exceeded my expectations. I appreciate the dedicated focus on women's fitness and practical self-defence.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    num: '01',
    question: 'What styles and programs does Shotokan Martial Art offer?',
    answer:
      'We teach traditional Shotokan Karate for kids and adults, alongside private 1-on-1 coaching, home training, women’s fitness and self-defence, cardio conditioning, and flexibility training in Central Delhi.',
  },
  {
    num: '02',
    question: 'Can complete beginners or young children join without prior experience?',
    answer:
      'Yes. All ages and backgrounds are welcome. Beginners start with foundational stances, blocks, strikes, and mobility drills at a supportive pace before advancing toward belt gradings.',
  },
  {
    num: '03',
    question: 'Who leads the training and belt preparation?',
    answer:
      'Classes are led by Founder & Head Instructor Shihan Vijay Kumar—a 6th Dan Black Belt in Shotokan Karate, Grade A National Referee, state and national medalist, with over 16 years of teaching experience.',
  },
  {
    num: '04',
    question: 'Where are your training locations in Central Delhi?',
    answer:
      'Our primary dojo is located at J-Block, Mandir Marg, New Delhi 110001, and we serve students across Karol Bagh, Connaught Place, Chawri Bazar, and surrounding Delhi areas—including home training options.',
  },
  {
    num: '05',
    question: 'How do students qualify for state, national, or international tournaments?',
    answer:
      'Students showing commitment and technical readiness receive targeted kata and kumite coaching aligned with official federation standards, preparing them for district, state, national, and international competitions.',
  },
];
