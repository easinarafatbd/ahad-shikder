// Content for the portfolio, taken from Md Ahad Shikder's CV.

export const profile = {
  name: "Md Ahad Shikder",
  shortName: "Ahad Shikder",
  role: "Sustainable Solutions Engineering student",
  location: "Helsinki, Finland",
  email: "ahadshikder24@gmail.com",
  linkedin: "https://www.linkedin.com/in/md-ahad-shikder-a743b3245/",
  website: "https://ahadshikder.com",
  photo: "https://i.postimg.cc/RZv3dLtR/aha-da-sa-kada-ra.png",
  summary:
    "Engineering student specialising in Sustainable Solutions Engineering at LAB University of Applied Sciences, with hands-on experience in business operations, entrepreneurship and industrial services.",
  seeking: [
    "Project coordination",
    "Sustainability",
    "Environmental services",
    "Research assistance",
    "International organisations",
  ],
};

export const stats = [
  { value: 4, suffix: "+", label: "Years in Finland" },
  { value: 2, suffix: "", label: "Organisations founded" },
  { value: 3, suffix: "", label: "Languages spoken" },
  { value: 2027, suffix: "", label: "Graduating" },
];

export const marquee = [
  "Sustainable material cycles",
  "Circular economy",
  "Resource efficiency",
  "Project coordination",
  "Entrepreneurship",
  "Community leadership",
  "Stakeholder coordination",
  "Environmental policy",
  "Intercultural communication",
  "Research & reporting",
];

// The four chapters of the sticky scroll story.
export const journey = [
  {
    key: "study",
    step: "Learn",
    title: "Engineering for sustainability",
    text: "Studying Sustainable Solutions Engineering at LAB University of Applied Sciences in Lappeenranta, focused on material cycles, resource efficiency and environmental sustainability.",
    period: "2022 — 2027",
    card: {
      eyebrow: "LAB University",
      heading: "Sustainable Solutions Engineering",
      rows: ["Sustainable material cycles", "Resource efficiency", "Research methods & reporting", "Business development"],
    },
    chips: ["B.Eng in progress", "Lappeenranta"],
  },
  {
    key: "build",
    step: "Build",
    title: "Hands-on industrial work",
    text: "Worked as a scaffolder with Saimaan Työpalvelu Oy, building and maintaining lofts inside UPM industrial facilities, with a valid Finnish Occupational Safety Card.",
    period: "2022",
    card: {
      eyebrow: "Saimaan Työpalvelu Oy",
      heading: "Scaffolder in construction",
      rows: ["Loft maintenance", "Small & large lofts at UPM", "80 hours / month", "Safety-first procedures"],
    },
    chips: ["Safety Card ✓", "UPM industries"],
  },
  {
    key: "found",
    step: "Found",
    title: "Running my own business",
    text: "Founded MAS Palvelut, a cleaning and logistics services company in Helsinki — organising delivery, scheduling, customers, administration and finances.",
    period: "2024 — now",
    card: {
      eyebrow: "MAS Palvelut",
      heading: "Business owner",
      rows: ["Cleaning services", "Logistics", "Scheduling & customers", "Administration & finance"],
    },
    chips: ["Founder", "Helsinki"],
  },
  {
    key: "lead",
    step: "Lead",
    title: "Building community",
    text: "Founder and President of City Bluster ry, a non-profit sports organisation bringing the Bangladeshi community in the Helsinki area together through cricket and events.",
    period: "2024 — now",
    card: {
      eyebrow: "City Bluster ry",
      heading: "Founder & President",
      rows: ["Cricket matches", "Community events", "Member coordination", "Social inclusion"],
    },
    chips: ["Non-profit", "Cricket 🏏"],
  },
];

export const strengths = [
  {
    icon: "Leaf",
    title: "Sustainability mindset",
    text: "Circular economy, resource efficiency and practical engineering solutions for environmental challenges.",
    tone: "emerald",
    wide: true,
  },
  {
    icon: "Briefcase",
    title: "Business operations",
    text: "Owner of a service company — from customer requirements to finances.",
    tone: "indigo",
  },
  {
    icon: "Users",
    title: "Community leadership",
    text: "Founded and lead a non-profit that grows teamwork and inclusion.",
    tone: "amber",
  },
  {
    icon: "ClipboardList",
    title: "Project coordination",
    text: "Plans theme-based projects, keeps deadlines and reports clearly to stakeholders.",
    tone: "sky",
    wide: true,
  },
  {
    icon: "Globe2",
    title: "Intercultural communication",
    text: "Works across Bangladeshi, Finnish and international teams with ease.",
    tone: "violet",
    full: true,
  },
];

export const experience = [
  {
    role: "Business Owner",
    org: "MAS Palvelut",
    place: "Helsinki, Finland",
    period: "Aug 2024 — Present",
    current: true,
    points: [
      "Own and manage a business focused on cleaning and logistics services.",
      "Organise service delivery and day-to-day business activities.",
      "Coordinate work schedules and customer requirements.",
      "Handle business administration and financial responsibilities.",
    ],
  },
  {
    role: "Cleaner",
    org: "Hokkinen Palvelut Oy",
    place: "Helsinki, Finland",
    period: "Jun 2024 — Present",
    current: true,
    points: [
      "Dishwashing and cleaning in kitchen and service areas.",
      "Operate dishwashing equipment and cleaning products to instructions.",
      "Maintain workplace hygiene and follow safety procedures.",
    ],
  },
  {
    role: "Scaffolder in Construction",
    org: "Saimaan Työpalvelu Oy",
    place: "Lappeenranta, Finland",
    period: "Sep 2022 — Dec 2022",
    points: [
      "Maintenance of lofts.",
      "Built small and large lofts inside UPM industrial facilities.",
    ],
  },
];

export const education = [
  {
    title: "Sustainable Solutions Engineering",
    org: "LAB University of Applied Sciences",
    place: "Lappeenranta, Finland",
    period: "Aug 2022 — Jul 2027",
    link: "https://lab.fi",
  },
  {
    title: "Occupational Safety Card",
    org: "Työturvallisuuskeskus",
    place: "Finland",
    period: "Sep 2022 — Sep 2026",
    link: "https://www.tyoturvallisuuskortti.fi",
  },
];

export const leadership = {
  org: "City Bluster ry",
  role: "Founder & President",
  period: "Aug 2024 — Present",
  text: "A Bangladeshi community-based non-profit sports organisation in the Helsinki metropolitan area, promoting community engagement, teamwork, social inclusion and sport.",
  link: "https://www.facebook.com/share/1cgodesUk3/?mibextid=wwXIfr",
  points: [
    "Founded and lead the organisation and its development.",
    "Organise cricket matches, team activities and social gatherings.",
    "Coordinate members and encourage participation.",
    "Manage event planning, logistics and arrangements.",
  ],
};

export const languages = [
  { name: "English", level: "Mother tongue", value: 100 },
  { name: "Bengali", level: "Mother tongue", value: 100 },
  { name: "Finnish", level: "A2 – B1", value: 42 },
];

export const skills = [
  "Business operations & management",
  "Engineering project management",
  "Project & activity coordination",
  "Teamwork & collaboration",
  "Community organising",
  "Research reports",
  "Deadline-driven project work",
  "Internal & project reporting",
  "Scaffolding",
  "Advanced cleaning",
  "Intercultural communication",
  "Microsoft Office",
  "Social media",
];

export const interests = [
  { emoji: "🌍", label: "International affairs & diplomacy" },
  { emoji: "⚖️", label: "Human rights & social development" },
  { emoji: "♻️", label: "Circular economy" },
  { emoji: "🏏", label: "Cricket & team sports" },
  { emoji: "✈️", label: "Travel & cultures" },
  { emoji: "🥾", label: "Hiking & swimming" },
  { emoji: "📚", label: "Reading" },
];
