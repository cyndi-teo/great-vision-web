export interface AboutHighlight {
  value: string;
  label: string;
}

export interface VisionMissionItem {
  id: "vision" | "mission";
  label: string;
  title: string;
  description: string;
  points: string[];
}

export type StoryIcon =
  | "rocket"
  | "landmark"
  | "heart"
  | "graduation"
  | "users"
  | "door"
  | "laptop"
  | "award"
  | "globe"
  | "sparkles";

export interface StoryMilestone {
  year: string;
  title: string;
  description: string;
  icon: StoryIcon;
}

export const ABOUT_HERO = {
  badge: "About",
  title: "About Us",
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "About Us" },
  ],
};

export const ABOUT_OVERVIEW = {
  eyebrow: "Who We Are",
  title: "A community built on dignity, opportunity, and sustained mentorship",
  paragraphs: [
    "Founded in 2012, Great Vision Charity Association began with a simple conviction: no child should have to leave school because of financial hardship. What started as a small circle of volunteers delivering school supplies has grown into a holistic education and welfare network across Malaysia.",
    "Beyond financial aid, we stay close to every student and family we serve. Through academic mentoring, career readiness workshops, and community outreach, we help young people build the confidence and skills to break the cycle of poverty for good.",
    "Every contribution is stewarded with full transparency, partnering with educators, local businesses, and everyday donors who share a common belief in the transformative power of education.",
  ],
  image: "https://picsum.photos/seed/gv-about-overview/900/680",
  imageAlt: "Great Vision volunteers and students smiling together at a community workshop",
  sinceYear: "Since 2012",
  sinceCaption: "Serving communities across Malaysia",
  highlights: [
    { value: "12+", label: "Years of grassroots service" },
    { value: "1,400+", label: "Students supported to date" },
    { value: "350+", label: "Active volunteers & mentors" },
  ] satisfies AboutHighlight[],
};

export const VISION_MISSION = {
  eyebrow: "Our Compass",
  taglineLabel: "Our Tagline",
  tagline: "Transforming Lives Through Education, Care & Opportunity.",
  taglineSub:
    "A promise that guides every scholarship awarded, every meal shared, and every student mentored.",
  items: [
    {
      id: "vision",
      label: "Our Vision",
      title: "A society where every child has an equal chance to thrive",
      description:
        "We envision an inclusive Malaysia where financial background never limits a young person's potential, and where empowered graduates uplift their families and communities.",
      points: [
        "Equitable access to quality primary, secondary, and tertiary education",
        "Self-reliant youth equipped with both academic and life skills",
        "Compassionate local communities united around shared responsibility",
      ],
    },
    {
      id: "mission",
      label: "Our Mission",
      title: "Sustained support from classroom essentials to graduation",
      description:
        "We bridge the gap for underprivileged students and families through targeted education sponsorships, hands-on mentorship, and essential community welfare programmes.",
      points: [
        "Provide transparent tuition, book, and living-allowance sponsorships",
        "Pair scholars with dedicated mentors for personal and career growth",
        "Mobilise volunteers and partners for meaningful grassroots outreach",
      ],
    },
  ] satisfies VisionMissionItem[],
};

export const STORY_TIMELINE = {
  kicker: "Our Story",
  titleStrong: "Growing",
  titleEm: "since 2012",
  subtitle:
    "Follow our journey from a handful of volunteers to a nationwide network of scholars, mentors, and partners.",
  milestones: [
    {
      year: "2012",
      title: "The Beginning",
      description:
        "A small group of friends in Kuala Lumpur sponsor uniforms, books, and bus fares for 18 children from low-income families.",
      icon: "rocket",
    },
    {
      year: "2013",
      title: "Officially Registered",
      description:
        "Great Vision is registered as Persatuan Harapan Mulia, giving donors a transparent, accountable home for their support.",
      icon: "landmark",
    },
    {
      year: "2014",
      title: "Back-To-School Drive",
      description:
        "Our first annual Back-To-School campaign equips 150 students with school bags, stationery, and shoes.",
      icon: "heart",
    },
    {
      year: "2015",
      title: "Scholarship Programme",
      description:
        "As our first students finish secondary school, we launch college and university scholarships with alumni mentoring.",
      icon: "graduation",
    },
    {
      year: "2017",
      title: "Volunteer Network",
      description:
        "Our volunteer community grows past 200 tutors, mentors, and helpers who give their weekends to our students.",
      icon: "users",
    },
    {
      year: "2018",
      title: "Learning Centre",
      description:
        "We open a community learning centre for weekend tuition, English and STEM workshops, and family counselling.",
      icon: "door",
    },
    {
      year: "2020",
      title: "Digital Access",
      description:
        "During school closures, donors help us deliver more than 300 laptops, tablets, and data plans so no student falls behind.",
      icon: "laptop",
    },
    {
      year: "2022",
      title: "Community Recognition",
      description:
        "Great Vision is recognised by local councils for its long-term impact on youth education in the Klang Valley.",
      icon: "award",
    },
    {
      year: "2024",
      title: "Nationwide Reach",
      description:
        "Adopt-a-Student expands to partner schools across Malaysia, with former scholars returning as mentors.",
      icon: "globe",
    },
    {
      year: "2026",
      title: "Looking Ahead",
      description:
        "Next, we aim to support 1,000 active scholars a year and open a second learning centre outside the Klang Valley.",
      icon: "sparkles",
    },
  ] satisfies StoryMilestone[],
};

