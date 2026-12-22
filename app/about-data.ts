export type LeadershipMember = {
  id: string;
  role: string;
  discipline: string;
  photo: string;
  name?: string;
  bio?: string;
  linkedin?: string;
};

export type AboutPrinciple = {
  num: string;
  title: string;
  body: string;
};

export type AboutDiscipline = {
  num: string;
  title: string;
  description: string;
  href: string;
  video: string;
  poster: string;
  alt: string;
};

export const aboutMedia = {
  showreel: {
    src: "https://res.cloudinary.com/dhr1korvs/video/upload/v1797847539/Generate_motion_graphics_commercial_c0fbfda7_n6kgxk.mp4",
    poster: "/about/showreel-poster.webp",
    label: "Nobizara creative motion graphics commercial",
  },
  floatingGallery: {
    src: "https://res.cloudinary.com/dhr1korvs/video/upload/v1797848048/Generating_looping_motion_design__daf13477_ykbude.mp4",
    poster: "/about/portraits-poster.webp",
    label: "Illustrative gallery representing creative studio culture",
  },
};

// Ordered by the studio leadership roster supplied for Nobizara.
// Optional name, bio, and linkedin fields can be filled directly without layout changes.
export const aboutTeam: readonly LeadershipMember[] = [
  {
    id: "web-app-developer",
    name: "Elijah Obafemi",
    role: "Senior Web & App Developer",
    discipline: "Web & Mobile Platforms",
    photo: "/team/team-5.webp",
  },
  {
    id: "product-designer",
    name: "Victor Ranti-Owoeye",
    role: "Senior Product Designer",
    discipline: "Product & Brand Design",
    photo: "/team/team-2.webp?v=2",
  },
  {
    id: "cybersecurity",
    name: "Elizabeth Gbemisola",
    role: "Senior Cybersecurity Engineer",
    discipline: "Security & Infrastructure",
    photo: "/team/team-7.webp?v=2",
  },
  {
    id: "ai-engineer",
    name: "Kolade Odunope",
    role: "Senior AI Engineer",
    discipline: "AI Systems & Automation",
    photo: "/team/team-3.webp?v=3",
  },
  {
    id: "ai-video-producer",
    name: "Ayomide Fasae",
    role: "Senior AI Video Producer",
    discipline: "Film & Creative Production",
    photo: "/team/team-6.webp?v=2",
  },
  {
    id: "software-engineer",
    name: "Prevail Ariyo",
    role: "App Developer",
    discipline: "Mobile & App Engineering",
    photo: "/team/team-4.webp?v=2",
  },
  {
    id: "ai-pm",
    name: "Liberty Timileyin",
    role: "Senior AI Project Manager",
    discipline: "Delivery & Strategy",
    photo: "/team/team-1.webp",
  },
];

export const aboutPrinciples: readonly AboutPrinciple[] = [
  {
    num: "01",
    title: "Start with the business.",
    body: "Before we design a screen, write a line of code or launch a campaign, we take time to understand the people, challenges and ambitions behind the project.",
  },
  {
    num: "02",
    title: "Make complexity feel simple.",
    body: "Technology should make life easier. We turn complicated processes into experiences people can understand and use confidently.",
  },
  {
    num: "03",
    title: "Stay curious.",
    body: "The possibilities keep changing. We experiment, learn and challenge familiar approaches to discover better ways forward.",
  },
  {
    num: "04",
    title: "Bring different minds together.",
    body: "Our strongest ideas emerge when creativity, engineering and business thinking share the same conversation.",
  },
  {
    num: "05",
    title: "Care about what happens next.",
    body: "Launching is one part of the journey. We care about how the work performs, how people respond and what we can improve over time.",
  },
];

export const aboutDisciplines: readonly AboutDiscipline[] = [
  {
    num: "01",
    title: "Digital Products",
    description:
      "Enterprise websites, mobile applications and custom software built around how your business works.",
    href: "/services/digital-technology",
    video:
      "https://res.cloudinary.com/dhr1korvs/video/upload/v1797495764/Generating_digital_product_showr__a97da82a_1_oasz3k.mp4",
    poster: "/reel/4.webp",
    alt: "Digital Products showcase preview",
  },
  {
    num: "02",
    title: "Artificial Intelligence",
    description:
      "Custom AI agents, intelligent automation and integrated systems that make everyday operations easier.",
    href: "/services/artificial-intelligence",
    video:
      "https://res.cloudinary.com/dhr1korvs/video/upload/v1797495759/Artificial_intelligence_product___08d41fd0_1_vnf5rq.mp4",
    poster: "/reel/2.webp",
    alt: "Artificial Intelligence showcase preview",
  },
  {
    num: "03",
    title: "Creative Marketing",
    description:
      "Brand experiences, cinematic advertising and performance campaigns designed to reach the right people.",
    href: "/services/marketing-growth",
    video:
      "https://res.cloudinary.com/dhr1korvs/video/upload/v1797495765/Model_wearing_couture_fashion_co__b4a8214f_w96d1j.mp4",
    poster: "/reel/5.webp",
    alt: "Creative Marketing showcase preview",
  },
];
