export type ProjectCategory =
  | "All"
  | "Motion & 3D"
  | "Generative AI & UGC"
  | "Broadcast & Brand";

export type ProjectEra = "All" | "AI & Hybrid" | "Before AI";

export interface ProjectVideo {
  id?: string;
  title?: string;
  url: string;
  aspect: "9:16" | "16:9";
}

export interface ProjectItem {
  order: number;
  id: string;
  title: string;
  client: string;
  clientCategory: string;
  year: string;
  era: Exclude<ProjectEra, "All">;
  category: Exclude<ProjectCategory, "All">;
  coverImage: string;
  summary: string;
  tools: string[];
  videos: ProjectVideo[];
  stills: string[];
  deliverables: string[];
  isConfidential?: boolean;
  confidentialityMessage?: string;
}

export function getYouTubeVideoId(url: string): string {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) {
      return parsed.pathname.replace(/^\//, "").split("/")[0] || "";
    }
    if (parsed.pathname.startsWith("/shorts/")) {
      return parsed.pathname.replace("/shorts/", "").split("/")[0] || "";
    }
    if (parsed.pathname.startsWith("/embed/")) {
      return parsed.pathname.replace("/embed/", "").split("/")[0] || "";
    }
    return parsed.searchParams.get("v") || "";
  } catch {
    return "";
  }
}

export function getYouTubeEmbedUrl(url: string, autoplay = false): string {
  const videoId = getYouTubeVideoId(url);
  return videoId
    ? `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=${autoplay ? 1 : 0}&rel=0&modestbranding=1`
    : url;
}

export function getYouTubeThumbnailUrl(url: string): string {
  const videoId = getYouTubeVideoId(url);
  return videoId ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` : "";
}

export const CLIENTS: string[] = [
  "University of West London (UK)",
  "International School of Musicians (UK)",
  "NHS Barts Health (UK)",
  "Ministry of Defence (UK)",
  "Ministry of Justice (UK)",
  "Mastercard (CyberPlus, Gamer Exchange)",
  "Eilish Fragrances (UAE)",
  "Tomtoc",
  "Gadget Candy (South Africa)",
  "Shining Stone (South Africa)",
  "SIWA Rickshaw & Electric Bikes (Pakistan)",
  "Ghauri Tyre & Tubes (Pakistan)",
  "DIN News (Pakistan)",
  "Khabrain Akhbar (Pakistan)",
];

export const HERO_SKILLS: {
  label: string;
  positionClass: string;
  duration: number;
  delay: number;
  offsetY: number;
}[] = [
  // Left Arc (4 staggered)
  {
    label: "Generative AI",
    positionClass: "top-[8%] left-[4%] sm:left-[7%] lg:left-[12%]",
    duration: 5.2,
    delay: 0,
    offsetY: 8,
  },
  {
    label: "3D Visuals",
    positionClass: "top-[28%] left-[1%] sm:left-[3%] lg:left-[6%]",
    duration: 5.8,
    delay: 0.4,
    offsetY: -9,
  },
  {
    label: "Video Editing",
    positionClass: "top-[50%] left-[1%] sm:left-[3%] lg:left-[6%]",
    duration: 6.1,
    delay: 0.8,
    offsetY: 10,
  },
  {
    label: "Graphic Design",
    positionClass: "top-[71%] left-[4%] sm:left-[7%] lg:left-[12%]",
    duration: 5.5,
    delay: 0.2,
    offsetY: -8,
  },
  // Right Arc (4 staggered)
  {
    label: "Motion Design",
    positionClass: "top-[8%] right-[4%] sm:right-[7%] lg:right-[12%]",
    duration: 5.6,
    delay: 0.3,
    offsetY: -8,
  },
  {
    label: "UI/UX System",
    positionClass: "top-[28%] right-[1%] sm:right-[3%] lg:right-[6%]",
    duration: 6.0,
    delay: 0.7,
    offsetY: 9,
  },
  {
    label: "Web and App Development",
    positionClass: "top-[50%] right-[1%] sm:right-[2%] lg:right-[4%]",
    duration: 6.4,
    delay: 0.5,
    offsetY: -10,
  },
  {
    label: "Game Development",
    positionClass: "top-[71%] right-[4%] sm:right-[7%] lg:right-[11%]",
    duration: 5.9,
    delay: 1.0,
    offsetY: 8,
  },
];

const NDA_MESSAGE =
  "Due to client confidentiality and active NDA protocols, visual deliverables for this project cannot be publicly displayed at this stage. Full case study and production reels will be published upon official public launch.";

export const PROJECTS: ProjectItem[] = [
  // Project 1: AI Videos
  {
    order: 1,
    id: "ai-videos",
    title: "AI Videos",
    client: "Featured AI & Motion Reel",
    clientCategory: "AI & Motion",
    year: "2026",
    era: "AI & Hybrid",
    category: "Generative AI & UGC",
    coverImage: "/projects/AI Videos.webp",
    summary:
      "Featured AI and motion storytelling reels spanning widescreen 16:9 and vertical 9:16 Shorts formats.",
    tools: ["Generative AI", "Motion Design", "Adobe Premiere"],
    videos: [
      {
        id: "yt-ai-featured-1",
        title: "Featured AI Reel",
        url: "https://youtu.be/X0DEj8PaDPs",
        aspect: "16:9",
      },
      {
        id: "sample-reel-1",
        title: "Featured AI & Motion Reel",
        url: "https://youtu.be/07Z4PodDYWo",
        aspect: "16:9",
      },
      {
        id: "short-yhacsQWzWAE",
        title: "AI Short Reel #2",
        url: "https://youtube.com/shorts/yhacsQWzWAE?feature=share",
        aspect: "9:16",
      },
      {
        id: "yt-chandni-1",
        title: "Chandni 1",
        url: "https://youtube.com/shorts/T63fmoDLc2g?feature=share",
        aspect: "9:16",
      },
      {
        id: "yt-chandni-2",
        title: "Chandni 2",
        url: "https://youtube.com/shorts/I5wsmCg0QxM?feature=share",
        aspect: "9:16",
      },
      {
        id: "yt-chandni-3",
        title: "Chandni 3",
        url: "https://youtube.com/shorts/90JbP6onrzI?feature=share",
        aspect: "9:16",
      },
    ],
    stills: [],
    deliverables: [
      "2 Widescreen AI & Motion Reels (16:9)",
      "4 Vertical AI Shorts Reels (9:16)",
      "Generative Visual Direction & Sound Design",
    ],
  },

  // Project 2: tomtoc
  {
    order: 2,
    id: "tomtoc",
    title: "tomtoc",
    client: "tomtoc",
    clientCategory: "Global Carry-Gear Commercial Series",
    year: "2023",
    era: "Before AI",
    category: "Motion & 3D",
    coverImage: "/projects/tomtoc.webp",
    summary:
      "Precision product motion graphics, commercial edits, and campaign visuals crafted for tomtoc's everyday carry and travel gear lineup.",
    tools: [
      "Adobe After Effects",
      "Adobe Premiere",
      "Adobe Photoshop",
      "Adobe Illustrator",
    ],
    videos: [
      { url: "https://youtube.com/shorts/5QSD8ccIigQ", aspect: "9:16" },
      { url: "https://youtube.com/shorts/IUqfKOJd7Jo", aspect: "9:16" },
      { url: "https://youtube.com/shorts/mVjkYxFX0gM", aspect: "9:16" },
      { url: "https://youtube.com/shorts/0CUsvI6JB8I", aspect: "9:16" },
      { url: "https://youtube.com/shorts/Dyu2mjoH4ZI", aspect: "9:16" },
      { url: "https://youtube.com/shorts/yE1NRUZ3sDw", aspect: "9:16" },
    ],
    stills: [
      "/projects/stills/tomtoc/tomtoc.jpg",
      "/projects/stills/tomtoc/646851998_1284898677116684_1519411705136448232_n.jpg",
      "/projects/stills/tomtoc/713765023_1356537229952828_598728618956395111_n.jpg",
      "/projects/stills/tomtoc/722225510_1365119805761237_1996063688486092423_n.jpg",
      "/projects/stills/tomtoc/751549596_1397568852516332_5137617651624015003_n.jpg",
      "/projects/stills/tomtoc/754427930_1400724442200773_1823885381332485819_n.jpg",
      "/projects/stills/tomtoc/754936306_1400724475534103_3198363358617967481_n.jpg",
      "/projects/stills/tomtoc/778972703_1427548796185004_7202927592713734843_n.jpg",
      "/projects/stills/tomtoc/844395083_1469737455299471_4600013285879666949_n.jpg",
      "/projects/stills/tomtoc/861787095_1486941066912443_3278499376481794567_n.jpg",
      "/projects/stills/tomtoc/886056801_1490109259928957_95461014658714459_n.jpg",
      "/projects/stills/tomtoc/886577204_1490109356595614_8225955765872792595_n.jpg",
      "/projects/stills/tomtoc/907903374_1504561221817094_3527003833557822345_n.jpg",
    ],
    deliverables: [
      "6 Product Commercial Reels (9:16)",
      "13 Campaign Product Stills",
      "Motion Callouts & Packaging Graphics",
    ],
  },

  // Project 3: Shining Stone
  {
    order: 3,
    id: "shining-stone",
    title: "Shining Stone",
    client: "Shining Stone (South Africa)",
    clientCategory: "Luxury Jewelry Campaign & AI Visuals",
    year: "2025",
    era: "AI & Hybrid",
    category: "Generative AI & UGC",
    coverImage: "/projects/Shining Stone.webp",
    summary:
      "AI-accelerated luxury jewelry campaign combining generative visual storytelling, dynamic product reels, and editorial still look-dev.",
    tools: ["Google Flow", "Adobe Premiere"],
    videos: [
      { url: "https://youtube.com/shorts/uLCMLiGsrUw", aspect: "9:16" },
      { url: "https://youtube.com/shorts/ZIoDRAU5pAw", aspect: "9:16" },
      { url: "https://youtube.com/shorts/8rht9eOGtkQ", aspect: "9:16" },
      { url: "https://youtube.com/shorts/keoSyNSY01w", aspect: "9:16" },
      { url: "https://youtube.com/shorts/VHAEUW4w4YY", aspect: "9:16" },
      { url: "https://youtube.com/shorts/jDW_vHK75uA", aspect: "9:16" },
      { url: "https://youtube.com/shorts/b81VrBIETHs", aspect: "9:16" },
    ],
    stills: [
      "/projects/stills/shining-stone/1.png",
      "/projects/stills/shining-stone/2.png",
      "/projects/stills/shining-stone/3.png",
      "/projects/stills/shining-stone/4.png",
      "/projects/stills/shining-stone/5.png",
      "/projects/stills/shining-stone/6.png",
    ],
    deliverables: [
      "7 Vertical AI Campaign Reels (9:16)",
      "6 Editorial Product Still Look-Devs",
      "Generative Lighting & Macro Transitions",
    ],
  },

  // Project 4: ID Theft Protection
  {
    order: 4,
    id: "id-theft-protection",
    title: "ID Theft Protection",
    client: "Enterprise Identity Security",
    clientCategory: "Cybersecurity & Identity Protection Campaign",
    year: "2023",
    era: "Before AI",
    category: "Broadcast & Brand",
    coverImage: "/projects/mastercard.webp?v=2",
    summary:
      "Broadcast-grade motion design and kinetic explainer animation produced for an enterprise ID Theft Protection campaign.",
    tools: [
      "Adobe After Effects",
      "Adobe Premiere",
      "Adobe Photoshop",
      "Adobe Illustrator",
    ],
    videos: [{ url: "https://youtu.be/jvkng_jZaSI", aspect: "16:9" }],
    stills: [],
    deliverables: [
      "Widescreen Digital Explainer Film (16:9)",
      "Kinetic Typography & Motion Graphics",
      "Broadcast-Grade Finishing",
    ],
  },

  // Project 5: TLS (Confidential / Pre-Launch)
  {
    order: 5,
    id: "tls",
    title: "TLS",
    client: "TLS",
    clientCategory: "Enterprise Motion & Visual Production",
    year: "2024",
    era: "Before AI",
    category: "Motion & 3D",
    coverImage: "/projects/TLS.webp",
    summary:
      "3D and motion design production crafted for TLS across digital and brand touchpoints.",
    tools: [
      "Adobe After Effects",
      "Adobe Premiere",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "3D Blender",
    ],
    videos: [],
    stills: [],
    deliverables: [
      "Confidential Enterprise Motion Assets",
      "3D Brand Visualizations (Pre-Launch)",
      "Protected under Active Client NDA",
    ],
    isConfidential: true,
    confidentialityMessage: NDA_MESSAGE,
  },

  // Project 6: Cyber Gem Technologies
  {
    order: 6,
    id: "cyber-gem-technologies",
    title: "Cyber Gem Technologies",
    client: "Cyber Gem Technologies",
    clientCategory: "Tech Brand & AI Motion Series",
    year: "2025",
    era: "AI & Hybrid",
    category: "Motion & 3D",
    coverImage: "/projects/Cyber Gem.webp",
    summary:
      "High-impact digital brand motion series built with generative visual workflows, custom compositing, and sharp social-first editing.",
    tools: [
      "Google Flow",
      "Claude Code",
      "Adobe Photoshop",
      "Adobe Premiere",
    ],
    videos: [
      { url: "https://youtube.com/shorts/LlBHjdW_ItQ", aspect: "9:16" },
      { url: "https://youtube.com/shorts/s2prVsfNsH0", aspect: "9:16" },
      { url: "https://youtube.com/shorts/O4xrfuhS2UI", aspect: "9:16" },
      { url: "https://youtube.com/shorts/hhHttN30Oq8", aspect: "9:16" },
      { url: "https://youtube.com/shorts/xiPGL2ILzDc", aspect: "9:16" },
      { url: "https://youtube.com/shorts/p9PNwnxvNPQ", aspect: "9:16" },
      { url: "https://youtube.com/shorts/8Kr2k00xxcQ", aspect: "9:16" },
    ],
    stills: [],
    deliverables: [
      "7 Vertical Tech Brand Reels (9:16)",
      "Generative Motion Compositing",
      "Social-First Editorial Cutdowns",
    ],
  },

  // Project 7: University of West London (Confidential / Pre-Launch)
  {
    order: 7,
    id: "university-of-west-london",
    title: "University of West London",
    client: "University of West London (UK)",
    clientCategory: "Higher Education Visual & 3D Production",
    year: "2024",
    era: "Before AI",
    category: "Broadcast & Brand",
    coverImage: "/projects/University of west london.webp",
    summary:
      "Visual motion and 3D design deliverables developed for University of West London.",
    tools: [
      "Adobe After Effects",
      "Adobe Premiere",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "3D Blender",
    ],
    videos: [],
    stills: [],
    deliverables: [
      "Campaign Motion & 3D Deliverables",
      "Institutional Visual Systems (Pre-Launch)",
      "Protected under Active Client NDA",
    ],
    isConfidential: true,
    confidentialityMessage: NDA_MESSAGE,
  },

  // Project 8: Ministry of Defence (UK) (Confidential / Pre-Launch)
  {
    order: 8,
    id: "ministry-of-defence-uk",
    title: "Ministry of Defence (UK)",
    client: "Ministry of Defence (UK)",
    clientCategory: "Institutional 3D & Motion Production",
    year: "2023",
    era: "Before AI",
    category: "Broadcast & Brand",
    coverImage: "/projects/Ministry of defence.webp",
    summary:
      "Structured motion graphics and 3D visual craft produced for Ministry of Defence (UK) initiatives.",
    tools: [
      "Adobe After Effects",
      "Adobe Premiere",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "3D Blender",
    ],
    videos: [],
    stills: [],
    deliverables: [
      "Institutional Motion & 3D Graphics",
      "Protected Briefing Visualizations",
      "Restricted under Active Client NDA",
    ],
    isConfidential: true,
    confidentialityMessage: NDA_MESSAGE,
  },

  // Project 9: WinStore
  {
    order: 9,
    id: "winstore",
    title: "WinStore",
    client: "WinStore",
    clientCategory: "E-Commerce & Retail Commercial Suite",
    year: "2023",
    era: "Before AI",
    category: "Broadcast & Brand",
    coverImage: "/projects/WinStore.webp",
    summary:
      "Multi-format promotional campaign spanning widescreen commercials and vertical social ads for retail and delivery services.",
    tools: [
      "Adobe After Effects",
      "Adobe Premiere",
      "Adobe Photoshop",
      "Adobe Illustrator",
    ],
    videos: [
      { url: "https://youtube.com/shorts/v1xKR5F93uU", aspect: "9:16" },
      { url: "https://youtu.be/9-cjPorQaEs", aspect: "16:9" },
      { url: "https://youtu.be/In3ru7loDFQ", aspect: "16:9" },
      { url: "https://youtube.com/shorts/5mEcnxmdvrs", aspect: "9:16" },
      { url: "https://youtube.com/shorts/AzZ1wHC---8", aspect: "9:16" },
    ],
    stills: [],
    deliverables: [
      "2 Widescreen Commercials (16:9)",
      "3 Vertical Promotional Ads (9:16)",
      "Multi-Format Motion Toolkit",
    ],
  },

  // Project 10: Ministry of Justice (Confidential / Pre-Launch)
  {
    order: 10,
    id: "ministry-of-justice",
    title: "Ministry of Justice",
    client: "Ministry of Justice (UK)",
    clientCategory: "Institutional Visual & Motion Production",
    year: "2023",
    era: "Before AI",
    category: "Broadcast & Brand",
    coverImage: "/projects/Ministry of Justice.webp",
    summary:
      "Visual design and motion production deliverables created for Ministry of Justice (UK) initiatives.",
    tools: [
      "Adobe After Effects",
      "Adobe Premiere",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "3D Blender",
    ],
    videos: [],
    stills: [],
    deliverables: [
      "Protected Institutional Visual Deliverables",
      "Pre-Launch Motion & 3D Graphics",
      "Restricted under Active Client NDA",
    ],
    isConfidential: true,
    confidentialityMessage: NDA_MESSAGE,
  },

  // Project 11: International School of Musicians (Confidential / Pre-Launch)
  {
    order: 11,
    id: "international-school-of-musicians",
    title: "International School of Musicians",
    client: "International School of Musicians (UK)",
    clientCategory: "Education Visual & Motion Production",
    year: "2024",
    era: "Before AI",
    category: "Broadcast & Brand",
    coverImage: "/projects/International School of Musicians.webp",
    summary:
      "Visual design and motion production deliverables developed for International School of Musicians (UK).",
    tools: [
      "Adobe After Effects",
      "Adobe Premiere",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "3D Blender",
    ],
    videos: [],
    stills: [],
    deliverables: [
      "Protected Educational Visual Deliverables",
      "Pre-Launch Motion & Brand Graphics",
      "Restricted under Active Client NDA",
    ],
    isConfidential: true,
    confidentialityMessage: NDA_MESSAGE,
  },

  // Project 12: Barts Health NHS Trust (Confidential / Pre-Launch)
  {
    order: 12,
    id: "barts-health-nhs-trust",
    title: "Barts Health NHS Trust",
    client: "Barts Health NHS Trust (UK)",
    clientCategory: "Healthcare Visual & Motion Production",
    year: "2024",
    era: "Before AI",
    category: "Broadcast & Brand",
    coverImage: "/projects/Barts Health NHS Trust.webp",
    summary:
      "Visual design and motion production deliverables produced for Barts Health NHS Trust (UK) initiatives.",
    tools: [
      "Adobe After Effects",
      "Adobe Premiere",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "3D Blender",
    ],
    videos: [],
    stills: [],
    deliverables: [
      "Protected Healthcare Visual Deliverables",
      "Pre-Launch Motion & Explainer Graphics",
      "Restricted under Active Client NDA",
    ],
    isConfidential: true,
    confidentialityMessage: NDA_MESSAGE,
  },
];

export const THREE_D_SHOWCASE = {
  eyebrow: "3D & GAME ART VAULT • BEFORE AI",
  title: "3D Products & Game Elements",
  description:
    "Hard-surface product visualizations, game-ready props, environment assets, and real-time 3D look-development crafted across commercial and interactive pipelines.",
  tools: [
    "3ds Max",
    "Blender",
    "Adobe After Effects",
    "Adobe Premiere",
    "Adobe Photoshop",
  ],
  artStationUrl: "https://sakhi.artstation.com/",
  images: [
    { src: "/projects/3d-showcase/1.jpg", label: "3D Asset 01" },
    { src: "/projects/3d-showcase/2.jpg", label: "3D Asset 02" },
    { src: "/projects/3d-showcase/3.jpg", label: "3D Asset 03" },
    { src: "/projects/3d-showcase/4.jpg", label: "3D Asset 04" },
    { src: "/projects/3d-showcase/5.jpg", label: "3D Asset 05" },
    { src: "/projects/3d-showcase/6.jpg", label: "3D Asset 06" },
  ],
};

export const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "AI Ideation, Storyboarding & Visual Design",
    summary:
      "Foundational vector and graphic design craft paired with generative ideation, moodframes, and beat-accurate animatics before production.",
    tools: [
      "Adobe Illustrator",
      "CorelDRAW",
      "Adobe Photoshop",
      "Google Flow",
      "Gemini",
    ],
  },
  {
    step: "02",
    title: "2D/3D & Motion Production",
    summary:
      "Hero CGI product renders, procedural simulations, broadcast graphics, and kinetic typography crafted for tactile screen presence.",
    tools: ["After Effects", "Blender", "C4D", "Houdini"],
  },
  {
    step: "03",
    title: "UI/UX & Interactive Web",
    summary:
      "Design systems, responsive product interfaces, real-time 3D web experiences, and scroll-choreographed digital flagships.",
    tools: ["Figma", "WordPress", "GSAP", "Unreal Engine"],
  },
  {
    step: "04",
    title: "Post-Production & UGC Performance",
    summary:
      "Cinema-grade finishing, color pipelines, AI voice & sound design, and high-converting multi-aspect social deliverables.",
    tools: ["DaVinci Resolve", "Premiere Pro", "ElevenLabs"],
  },
];

export const CAREER_TIMELINE = [
  {
    period: "2021 – Present",
    role: "Graphic Designer & Animation Artist",
    company: "IDM",
    location: "Lahore, Pakistan",
    highlight:
      "Create brand campaigns, explainers, motion graphics, 2D/3D assets, and UGC-style performance ad creatives while integrating generative AI into ideation, storyboarding, content creation, video editing, and post-production.",
  },
  {
    period: "2019 – 2021",
    role: "UX Designer",
    company: "SwipeHalal Food App",
    location: "Lahore, Pakistan",
    highlight:
      "Designed user journeys, wireframes, prototypes, design systems, icons, and micro-animations in Figma.",
  },
  {
    period: "2011 – 2017",
    role: "Graphic Designer & 2D/3D Animator",
    company: "SBN TV",
    location: "Lahore, Pakistan",
    highlight:
      "Produced channel idents, broadcast packages, 3D animation, and on-air motion graphics; managed multi-camera video editing, green-screen keying, CG compositing, colour grading, and audio post-production for broadcast programming.",
  },
  {
    period: "2007 – 2011",
    role: "Graphic Designer & 2D/3D Animator",
    company: "DIN News",
    location: "Lahore, Pakistan",
    highlight:
      "Developed news graphics, virtual sets, lower thirds, animated titles, and visual stories.",
  },
];

export const SKILLS_EXPERTISE = [
  {
    category: "Creative & Motion",
    items: [
      "2D/3D Animation",
      "Motion Graphics",
      "Branding",
      "Commercial Videos",
      "Compositing",
      "UGC Ads",
    ],
  },
  {
    category: "Game & Interactive",
    items: [
      "Unreal Engine Blueprints (Visual Scripting)",
      "Game Development",
      "Interactive Logic",
    ],
  },
  {
    category: "UI/UX & Automation",
    items: [
      "Wireframing",
      "Prototypes",
      "Design Systems",
      "Product Visuals",
      "Web Animations",
      "AI Workflows",
      "MCP Connectors",
      "Prompt Engineering",
      "Automation",
    ],
  },
];

export const TECH_STACK = [
  {
    category: "Design & Video",
    code: "01 // POST & BRAND",
    items: [
      "Photoshop",
      "Illustrator",
      "CorelDRAW",
      "After Effects",
      "Premiere Pro",
      "Audition",
      "DaVinci Resolve",
      "Figma",
    ],
  },
  {
    category: "3D & Game",
    code: "02 // CGI & ENGINE",
    items: ["Blender", "3ds Max", "Cinema 4D", "Houdini", "Unreal Engine"],
  },
  {
    category: "Generative AI & Web",
    code: "03 // AI & INTERACTIVE",
    items: [
      "Midjourney",
      "Stable Diffusion / ComfyUI",
      "Firefly",
      "Runway",
      "Kling",
      "ElevenLabs",
      "ChatGPT",
      "Claude",
      "Gemini",
      "Google Flow",
      "Higgsfield",
      "ControlNet / LoRA",
      "WordPress",
      "GSAP",
    ],
  },
];

export const EDUCATION = {
  degree: "Bachelor of Arts (BA)",
  institution: "University of the Punjab",
  period: "2005–2007",
};

export const CONTACT_INFO = {
  email: "asim71112@gmail.com",
  phone: "0315 3769361",
  phoneHref: "tel:+923153769361",
  location: "Lahore, Pakistan",
  artstation: "https://sakhi.artstation.com/",
  artstationDisplay: "sakhi.artstation.com",
};
