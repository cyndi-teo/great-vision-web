export interface ImpactStat {
  target: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
  sub: string;
}

export interface ProgrammeItem {
  id: string;
  title: string;
  body: string;
  cta: string;
  href: string;
  tag: string;
  image: string;
}

export interface StudentProfile {
  name: string;
  level: string;
  course: string;
  location: string;
  bio: string;
  need: string;
  image: string;
  imageAlt: string;
}

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

export interface ActivityItem {
  label: string;
  ariaLabel: string;
  toneClass: string;
  image: string;
  imageAlt: string;
  tags: string[];
  href: string;
}

export const IMPACT_STATS: ImpactStat[] = [
  {
    target: 1250,
    suffix: "+",
    label: "Students Helped",
    sub: "Across primary, secondary, college, and university levels",
  },
  {
    target: 480,
    suffix: "+",
    label: "Active Volunteers",
    sub: "Mentors, tutors, and youth leaders giving their time",
  },
  {
    target: 3.8,
    prefix: "RM ",
    suffix: "M",
    decimals: 1,
    label: "Funding Raised",
    sub: "Channelled directly into tuition, allowances, and supplies",
  },
];

export const PROGRAMMES: ProgrammeItem[] = [
  {
    id: "scholarship",
    title: "Great Vision Scholarship",
    body: "Financial scholarships and career mentorship for deserving college and university students from low-income households, helping them graduate without overwhelming debt.",
    cta: "Explore Scholarship",
    href: "#scholarship",
    tag: "For college & university students",
    image: "https://picsum.photos/seed/gv-prog-scholar/800/860",
  },
  {
    id: "educare",
    title: "Great Vision EduCARE",
    body: "Monthly schooling allowances paired with regular check-ins and family support so students can focus on their studies with peace of mind.",
    cta: "Explore EduCARE",
    href: "#educare",
    tag: "Monthly student sponsorship",
    image: "https://picsum.photos/seed/gv-prog-educare/800/860",
  },
  {
    id: "eduaid",
    title: "Great Vision EduAID",
    body: "Rapid, targeted education relief covering exam fees, laptops, transport, and urgent academic expenses when families face unexpected hardship.",
    cta: "Explore EduAID",
    href: "#eduaid",
    tag: "Targeted education relief",
    image: "https://picsum.photos/seed/gv-prog-eduaid/800/860",
  },
  {
    id: "back-to-school",
    title: "Back-To-School",
    body: "Annual distribution of school uniforms, shoes, bags, and stationery so every child steps into the new school year feeling prepared and proud.",
    cta: "Explore Back-To-School",
    href: "#back-to-school",
    tag: "Primary & secondary students",
    image: "https://picsum.photos/seed/gv-prog-bts/800/860",
  },
  {
    id: "you-and-me",
    title: "You & Me Educational Program",
    body: "Interactive weekend tuition, English communication workshops, and life-skills sessions led by volunteers to build student confidence.",
    cta: "Explore You & Me",
    href: "#you-and-me",
    tag: "Mentoring & tuition",
    image: "https://picsum.photos/seed/gv-prog-youme/800/860",
  },
  {
    id: "rakan-shopping",
    title: "Rakan Shopping",
    body: "Our special community project pairing volunteers with beneficiary families for monthly grocery shopping, easing daily household costs.",
    cta: "Explore Rakan Shopping",
    href: "#rakan-shopping",
    tag: "Special Project",
    image: "https://picsum.photos/seed/gv-prog-rakan/800/860",
  },
];

export const ADOPT_STUDENTS: StudentProfile[] = [
  {
    name: "Aiman Hakim, 20",
    level: "University • Year 2",
    course: "B.Sc. Computer Science",
    location: "Selangor",
    bio: "First in his family to attend university. Aiman balances part-time campus work with classes and dreams of building software for local schools.",
    need: "RM 250 / month",
    image: "https://picsum.photos/seed/gv-adopt-1/640/480",
    imageAlt: "Portrait of Aiman, university student",
  },
  {
    name: "Mei Ling, 19",
    level: "College • Diploma",
    course: "Diploma in Nursing",
    location: "Kuala Lumpur",
    bio: "Raised by a single mother, Mei Ling is passionate about community healthcare and needs support for clinical uniforms, transport, and textbooks.",
    need: "RM 200 / month",
    image: "https://picsum.photos/seed/gv-adopt-2/640/480",
    imageAlt: "Portrait of Mei Ling, college student",
  },
  {
    name: "Kavitha Devi, 17",
    level: "Secondary • Form 5",
    course: "SPM Science Stream",
    location: "Perak",
    bio: "Preparing for her SPM exams with top marks in Biology and Mathematics. Support helps cover tuition, revision books, and school meals.",
    need: "RM 150 / month",
    image: "https://picsum.photos/seed/gv-adopt-3/640/480",
    imageAlt: "Portrait of Kavitha, secondary school student",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "Without the Great Vision Scholarship, I would have had to defer my degree to work full-time. Today I am a civil engineer and a volunteer mentor for new scholars.",
    name: "Daniel Lim",
    role: "Great Vision Scholarship • B.Eng. Graduate",
    avatar: "https://picsum.photos/seed/gv-alum-1/160/160",
  },
  {
    quote:
      "EduCARE lifted a huge weight off my parents' shoulders during my diploma years. Knowing someone believed in my education kept me going through every exam.",
    name: "Nurul Aina",
    role: "EduCARE Alumni • Diploma in Accounting",
    avatar: "https://picsum.photos/seed/gv-alum-2/160/160",
  },
  {
    quote:
      "When my laptop broke right before final-year projects, EduAID stepped in within days. That support helped me graduate on time with honours.",
    name: "Suresh Nair",
    role: "EduAID Recipient • B.Sc. Information Systems",
    avatar: "https://picsum.photos/seed/gv-alum-3/160/160",
  },
];

export const ACTIVITIES: ActivityItem[] = [
  {
    label: "You & Me Program",
    ariaLabel: "You and Me Program: weekend study skills and mentoring camp",
    toneClass: "tone-teal",
    image: "https://picsum.photos/seed/gv-act-1/720/800",
    imageAlt: "You and Me educational workshop with students",
    tags: ["Workshop", "Mentoring"],
    href: "#upcoming-event",
  },
  {
    label: "Back-To-School Drive",
    ariaLabel: "Back-To-School kits distributed to 320 students",
    toneClass: "tone-peach",
    image: "https://picsum.photos/seed/gv-act-2/720/800",
    imageAlt: "Back-To-School uniform and bag distribution",
    tags: ["School Fund", "320 Students"],
    href: "#upcoming-event",
  },
  {
    label: "University Guidance Day",
    ariaLabel: "SPM and university application guidance day",
    toneClass: "tone-sky",
    image: "https://picsum.photos/seed/gv-act-3/720/800",
    imageAlt: "College and university prep session",
    tags: ["Workshop", "SPM Prep"],
    href: "#upcoming-event",
  },
  {
    label: "Rakan Shopping",
    ariaLabel: "Rakan Shopping and festive outreach with student families",
    toneClass: "tone-sand",
    image: "https://picsum.photos/seed/gv-act-4/720/800",
    imageAlt: "Volunteers and families at Rakan Shopping",
    tags: ["Community", "Festive Outreach"],
    href: "#upcoming-event",
  },
  {
    label: "Learning Field Trip",
    ariaLabel: "Educational field trip for students",
    toneClass: "tone-mist",
    image: "https://picsum.photos/seed/gv-act-5/720/800",
    imageAlt: "Students on an educational field trip",
    tags: ["Outing", "Education"],
    href: "#upcoming-event",
  },
  {
    label: "Volunteer Day",
    ariaLabel: "Volunteer day with students and families",
    toneClass: "tone-linen",
    image: "https://picsum.photos/seed/gv-act-6/720/800",
    imageAlt: "Volunteers spending the day with students",
    tags: ["Volunteer", "Community"],
    href: "#upcoming-event",
  },
];
