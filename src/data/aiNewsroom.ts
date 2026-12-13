export type NewsroomMode = "breaking" | "standard";

export interface PipelineStage {
  id: number;
  code: string;
  title: string;
  phase: "Intelligence" | "Editorial" | "Production" | "Distribution";
  summary: string;
  agents: string[];
  inputs: string[];
  checks: string[];
  outputs: string[];
  standardTiming: string;
  breakingTiming: string;
  breakingNote: string;
}

export interface NewsCategoryItem {
  id: string;
  name: string;
  priorityLevel: "CRITICAL" | "HIGH" | "STANDARD";
  sources: string;
  verificationProfile: string;
  visualTemplate: string;
  sampleAngle: string;
  platforms: string[];
}

export interface CoreCapability {
  id: string;
  code: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
}

export interface PlatformAdaptationFormat {
  id: "youtube" | "shorts" | "social";
  label: string;
  aspectLabel: string;
  aspectRatioClass: string;
  duration: string;
  platforms: string[];
  visualStyle: string;
  audioVoiceover: string;
  captionsStyle: string;
  sampleTitle: string;
  sampleCopy: string;
  hashtags: string[];
}

export interface AdvancedFeatureItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  liveExample: string;
  impactMetric: string;
}

export const OPERATOR_CALLOUT = {
  badge: "1 Operator • Part-Time",
  headline:
    "A full-scale broadcast & digital newsroom engineered to be operated by a single person, even part-time.",
  subline:
    "News graphics, video editing, 2D/3D animations, and documentary visuals used to require a massive production crew and days of turnaround. Now, AI automates the entire visual and editorial pipeline from start to finish.",
} as const;

export const FLAGSHIP_METRICS = [
  OPERATOR_CALLOUT.badge,
  "2D/3D & Documentary AI",
  "11+ News Categories",
  "6–8 Social Platforms",
  "13-Stage AI Pipeline",
  "Human-in-the-Loop",
] as const;

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: 1,
    code: "01",
    title: "News Monitoring",
    phase: "Intelligence",
    summary:
      "Continuously ingests global wire feeds, verified journalist streams, official agency bulletins, and regional press portals in real time.",
    agents: ["Feed Ingestion Worker", "Stream Listener Agent"],
    inputs: [
      "RSS & Wire APIs",
      "Official Press Bulletins",
      "Verified Social Alerts",
    ],
    checks: [
      "Source allowlist & domain reputation validation",
      "Timestamp freshness & deduplication hash",
    ],
    outputs: ["Normalized Raw Event Stream", "Timestamped Source Cluster"],
    standardTiming: "Every 3 min",
    breakingTiming: "Real-time (< 5 sec)",
    breakingNote:
      "Switches to persistent webhook/stream listeners with instant priority interrupt.",
  },
  {
    id: 2,
    code: "02",
    title: "AI News Discovery",
    phase: "Intelligence",
    summary:
      "Clusters emerging signals across multiple outlets, detects velocity spikes, and scores public relevance before pitching a story candidate.",
    agents: ["Signal Clustering Agent", "Velocity Scoring Engine"],
    inputs: ["Raw Event Stream", "Historical Newsroom Memory"],
    checks: [
      "Cross-signal spike threshold verification",
      "Duplicate story suppression against 48h archive",
    ],
    outputs: ["Scored Story Candidate", "Signal Velocity Dossier"],
    standardTiming: "45 sec",
    breakingTiming: "< 4 sec",
    breakingNote:
      "Triggers breaking candidate promotion as soon as 2+ tier-1 wires corroborate.",
  },
  {
    id: 3,
    code: "03",
    title: "Story Classification",
    phase: "Intelligence",
    summary:
      "Categorizes each candidate across 11+ editorial beats, assigns urgency tier, and routes it into Breaking or Standard production tracks.",
    agents: ["Beat Taxonomy Classifier", "Smart Priority Router"],
    inputs: ["Scored Story Candidate", "11-Category Taxonomy Rules"],
    checks: [
      "Beat & sub-topic confidence check (>= 92%)",
      "Breaking vs. Standard routing policy match",
    ],
    outputs: ["Classified Story Ticket", "Assigned Beat & Priority SLA"],
    standardTiming: "12 sec",
    breakingTiming: "< 2 sec",
    breakingNote:
      "Auto-tags as Breaking News and pre-allocates fast-track render queues.",
  },
  {
    id: 4,
    code: "04",
    title: "Multi-Source Research",
    phase: "Intelligence",
    summary:
      "Aggregates primary documents, official statements, background timelines from AI Newsroom Memory, and diverse independent reporting.",
    agents: ["Deep Research Agent", "Memory Retrieval Agent"],
    inputs: ["Classified Story Ticket", "External Verified Sources", "Past Coverage Graph"],
    checks: [
      "Minimum 3 independent source triangulation",
      "Primary quote & official record extraction",
    ],
    outputs: ["Structured Research Brief", "Attributed Evidence Graph"],
    standardTiming: "2.5 min",
    breakingTiming: "25 sec",
    breakingNote:
      "Runs parallel source scraping while locking verifiable core facts first.",
  },
  {
    id: 5,
    code: "05",
    title: "Fact-Checking",
    phase: "Editorial",
    summary:
      "Cross-verifies dates, figures, entities, locations, and claims against primary citations, flagging any contradiction before drafting.",
    agents: ["Claim Verification Agent", "Contradiction Auditor"],
    inputs: ["Structured Research Brief", "Citation Matrix"],
    checks: [
      "Entity, numeric & chronology consistency pass",
      "Zero unverified speculation / rumor filter",
    ],
    outputs: ["Verified Fact Ledger", "Confidence & Risk Score"],
    standardTiming: "90 sec",
    breakingTiming: "18 sec",
    breakingNote:
      "Enforces strict confirmed-facts-only mode; uncertain claims are quarantined.",
  },
  {
    id: 6,
    code: "06",
    title: "AI News Writing",
    phase: "Editorial",
    summary:
      "Drafts multi-format editorial copy: neutral broadcast scripts, YouTube narration, short-form vertical hooks, and platform-native social posts.",
    agents: ["Lead Editorial Writer Agent", "Multi-Format Hook Specialist"],
    inputs: ["Verified Fact Ledger", "Newsroom Style & Tone Guide"],
    checks: [
      "Fact-to-claim binding check (100% grounded)",
      "Readability & runtime duration calibration",
    ],
    outputs: ["Draft Headline & Broadcast Script", "Platform Copy Variants"],
    standardTiming: "60 sec",
    breakingTiming: "15 sec",
    breakingNote:
      "Generates flash lower-thirds and 45s alert script ahead of long-form copy.",
  },
  {
    id: 7,
    code: "07",
    title: "Editorial Approval",
    phase: "Editorial",
    summary:
      "Human-in-the-Loop checkpoint where editors inspect the AI draft, audit citations, and either Approve for production or Request Revision.",
    agents: ["Editorial Gatekeeper UI", "Revision Loop Dispatcher"],
    inputs: ["Draft Script Package", "Verified Fact Ledger"],
    checks: [
      "Mandatory human sign-off on sensitive & breaking claims",
      "Revision feedback loop back to Stage 06 if rejected",
    ],
    outputs: ["Approved Production Lock", "Signed Editorial Audit Trail"],
    standardTiming: "Human Review",
    breakingTiming: "1-Click Fast Sign-Off",
    breakingNote:
      "Pushes instant mobile/desktop priority alert to the duty editor for rapid approval.",
  },
  {
    id: 8,
    code: "08",
    title: "Graphics & Video Production",
    phase: "Production",
    summary:
      "Assembles broadcast motion packages, 2D/3D explainer scenes, lower thirds, kinetic typography, and adaptive 16:9, 9:16, and 1:1 templates.",
    agents: ["Motion Composition Engine", "Visual Asset Generator"],
    inputs: ["Approved Script", "Brand Motion Kit", "3D/2D Visual Plates"],
    checks: [
      "Aspect-ratio safe zone & text legibility pass",
      "Visual pacing synced to script beat markers",
    ],
    outputs: ["16:9 Master Timeline", "9:16 Vertical Cut", "1:1 Social Carousel"],
    standardTiming: "4 min",
    breakingTiming: "45 sec",
    breakingNote:
      "Switches to Breaking Red-Alert modular broadcast templates for zero-delay rendering.",
  },
  {
    id: 9,
    code: "09",
    title: "Voice-Over & Audio Generation",
    phase: "Production",
    summary:
      "Synthesizes natural broadcast narration in target languages, mixes adaptive underscore beds, and applies loudness-normalized broadcast mastering.",
    agents: ["Neural Voice Director", "Audio Mastering Pipeline"],
    inputs: ["Time-Coded Script", "Language Profile", "Music & SFX Stems"],
    checks: [
      "Pronunciation dictionary & entity phonetics check",
      "-14 LUFS social / -23 LUFS broadcast loudness lock",
    ],
    outputs: ["Mastered Narration Stems", "Timed Word-Level Captions (.srt)"],
    standardTiming: "75 sec",
    breakingTiming: "20 sec",
    breakingNote:
      "Prioritizes crisp breaking bulletin voice profile with rapid caption alignment.",
  },
  {
    id: 10,
    code: "10",
    title: "Final Quality Control",
    phase: "Production",
    summary:
      "Automated QA scans every frame, audio peak, subtitle sync, branding watermark, and policy guideline before authorizing publication.",
    agents: ["Automated QA Inspector", "Compliance Policy Guard"],
    inputs: ["Rendered Video Masters", "Static Graphics", "Metadata Payloads"],
    checks: [
      "Audio-caption sync drift < 40ms",
      "Zero black frames, clipped text, or missing attributions",
    ],
    outputs: ["QA Certified Release Bundle", "Platform Checksums"],
    standardTiming: "30 sec",
    breakingTiming: "8 sec",
    breakingNote:
      "Runs parallel frame/audio checksums so compliant breaking clips go straight to dispatch.",
  },
  {
    id: 11,
    code: "11",
    title: "Multi-Platform Scheduling",
    phase: "Distribution",
    summary:
      "Determines optimal release windows per audience timezone and sequences YouTube, Shorts, Reels, TikTok, X, LinkedIn, and Facebook queues.",
    agents: ["Audience Timing Optimizer", "Queue Orchestrator"],
    inputs: ["QA Certified Release Bundle", "Historical Engagement Curves"],
    checks: [
      "Cross-platform conflict & spacing rules",
      "SEO titles, thumbnails, and hashtag validation",
    ],
    outputs: ["Synchronized Multi-Channel Schedule", "Platform Metadata Payloads"],
    standardTiming: "15 sec",
    breakingTiming: "Bypass -> Immediate (0 sec)",
    breakingNote:
      "Overrides peak-hour hold queues and triggers immediate simultaneous dispatch.",
  },
  {
    id: 12,
    code: "12",
    title: "Automated Publishing",
    phase: "Distribution",
    summary:
      "Publishes tailored media, thumbnails, native descriptions, and pinned source citations simultaneously across 6–8 connected social platforms.",
    agents: ["Platform Dispatch Connectors", "Publishing Verifier"],
    inputs: ["Scheduled Release Jobs", "Platform API Credentials"],
    checks: [
      "API upload confirmation & live URL verification",
      "Auto-pinned primary context comment where supported",
    ],
    outputs: ["6–8 Live Published Assets", "Unified Distribution Receipt"],
    standardTiming: "40 sec",
    breakingTiming: "12 sec",
    breakingNote:
      "Dispatches X/Threads/Shorts flash alerts first, followed immediately by full video.",
  },
  {
    id: 13,
    code: "13",
    title: "Performance Monitoring",
    phase: "Distribution",
    summary:
      "Tracks retention curves, click-through rate, velocity, and developing story updates—feeding insights into AI Newsroom Memory for follow-up coverage.",
    agents: ["Telemetry Analytics Agent", "Follow-Up Trigger Agent"],
    inputs: ["Live Platform Webhooks", "Audience Retention & Wire Updates"],
    checks: [
      "Developing story update detection (triggers follow-up loop)",
      "Hook retention benchmark comparison",
    ],
    outputs: ["Performance Feedback Loop", "Automated Follow-Up Triggers"],
    standardTiming: "Continuous (24h/7d)",
    breakingTiming: "Live 60s Telemetry",
    breakingNote:
      "Monitors breaking story mutations every minute to spawn instant update reels.",
  },
];

export const NEWS_CATEGORIES: NewsCategoryItem[] = [
  {
    id: "breaking",
    name: "Breaking News",
    priorityLevel: "CRITICAL",
    sources: "Live Global Wires, Emergency Bulletins, Official Feeds",
    verificationProfile: "Fast-Track 2+ Tier-1 Corroboration + Human Fast Sign-Off",
    visualTemplate: "High-Contrast Red-Alert Lower Thirds & Kinetic Ticker",
    sampleAngle: "Immediate confirmed-facts bulletin followed by rolling 60s updates.",
    platforms: ["X / Twitter", "YouTube Shorts", "Instagram Reels", "TikTok", "Facebook"],
  },
  {
    id: "national",
    name: "National",
    priorityLevel: "HIGH",
    sources: "National Ministries, Civic Portals, Regional Correspondents",
    verificationProfile: "3-Source Policy Cross-Check & Official Gazette Lookup",
    visualTemplate: "Clean Editorial Map Overlays & Stat Callouts",
    sampleAngle: "Policy breakdown explaining real-world citizen & infrastructure impact.",
    platforms: ["YouTube 16:9", "Facebook", "X / Twitter", "Instagram", "WhatsApp"],
  },
  {
    id: "international",
    name: "International",
    priorityLevel: "HIGH",
    sources: "Global Diplomatic Wires, UN/Multilateral Feeds, Foreign Desks",
    verificationProfile: "Cross-Border Translation Audit & Primary Transcript Check",
    visualTemplate: "3D Globe Camera Moves & Geopolitical Context Cards",
    sampleAngle: "Contextualized global briefing linking regional events to broader shifts.",
    platforms: ["YouTube 16:9", "LinkedIn", "X / Twitter", "YouTube Shorts"],
  },
  {
    id: "politics",
    name: "Politics",
    priorityLevel: "HIGH",
    sources: "Parliamentary Records, Official Speeches, Legislative Trackers",
    verificationProfile: "Strict Neutrality Filter + Verbatim Quote Attribution",
    visualTemplate: "Split-Screen Quote Cards & Balanced Timeline Graphics",
    sampleAngle: "Fact-first legislative summary stripping partisan spin from policy details.",
    platforms: ["YouTube 16:9", "X / Twitter", "Facebook", "Threads"],
  },
  {
    id: "sports",
    name: "Sports",
    priorityLevel: "STANDARD",
    sources: "Official League Stats APIs, Federation Releases, Pressers",
    verificationProfile: "Real-Time Box Score & Fixture Integrity Check",
    visualTemplate: "High-Energy Kinetic Scoreboards & Match-Stat Reels",
    sampleAngle: "Post-match tactical recap with dynamic stat motion overlays.",
    platforms: ["YouTube Shorts", "Instagram Reels", "TikTok", "X / Twitter"],
  },
  {
    id: "crime-courts",
    name: "Crime & Courts",
    priorityLevel: "HIGH",
    sources: "Court Dockets, Law Enforcement Bulletins, Judicial Filings",
    verificationProfile: "Strict Legal Terminology & Defamation/Compliance Guard",
    visualTemplate: "Muted Documentary Style with Verified Document Highlights",
    sampleAngle: "Verified court ruling summary grounded strictly in public judicial records.",
    platforms: ["YouTube 16:9", "Facebook", "X / Twitter"],
  },
  {
    id: "health",
    name: "Health",
    priorityLevel: "HIGH",
    sources: "WHO, Peer-Reviewed Medical Journals, Public Health Agencies",
    verificationProfile: "Medical Citation Verification & Anti-Misinformation Gate",
    visualTemplate: "Clean 2D/3D Anatomical Explainers & Clinical Data Cards",
    sampleAngle: "Clear public health guidance translating clinical studies into visual steps.",
    platforms: ["YouTube 16:9", "Instagram", "YouTube Shorts", "LinkedIn"],
  },
  {
    id: "entertainment",
    name: "Entertainment",
    priorityLevel: "STANDARD",
    sources: "Studio Press Kits, Festival Releases, Verified Industry Trades",
    verificationProfile: "2-Source Trade Confirmation & Rights-Safe Media Check",
    visualTemplate: "Snappy Editorial Cuts, Typography Reveals & Culture Carousels",
    sampleAngle: "Fast-paced cultural roundup highlighting major releases and milestones.",
    platforms: ["Instagram Reels", "TikTok", "YouTube Shorts", "Instagram"],
  },
  {
    id: "science-tech",
    name: "Science & Technology",
    priorityLevel: "HIGH",
    sources: "Research Preprints, Engineering Blogs, Lab Announcements",
    verificationProfile: "Benchmark & Paper Methodology Cross-Check",
    visualTemplate: "Futuristic 3D Diagrams, UI Mockups & Spec Comparison Grids",
    sampleAngle: "Visual deep dive showing how new AI or hardware breakthroughs actually work.",
    platforms: ["YouTube 16:9", "LinkedIn", "X / Twitter", "YouTube Shorts"],
  },
  {
    id: "business",
    name: "Business",
    priorityLevel: "HIGH",
    sources: "Regulatory Filings, Earnings Releases, Central Bank Reports",
    verificationProfile: "Financial Metric & Currency Precision Audit",
    visualTemplate: "Minimalist Animated Charts, Ticker Overlays & Market Briefs",
    sampleAngle: "Executive market digest turning quarterly filings into clear motion charts.",
    platforms: ["LinkedIn", "YouTube 16:9", "X / Twitter", "Instagram"],
  },
  {
    id: "weather",
    name: "Weather",
    priorityLevel: "CRITICAL",
    sources: "Meteorological Radar APIs, National Climate Advisories",
    verificationProfile: "Official Alert Level & Geographic Boundary Sync",
    visualTemplate: "Animated Radar Overlays, Severity Badges & Safety Checklists",
    sampleAngle: "Actionable regional forecast and storm preparedness visual alert.",
    platforms: ["Facebook", "X / Twitter", "YouTube Shorts", "WhatsApp"],
  },
];

export const CORE_CAPABILITIES: CoreCapability[] = [
  {
    id: "intelligence",
    code: "01 // INTELLIGENCE",
    title: "News Intelligence & Discovery",
    tagline: "24/7 signal scanning across global wires, beats & emerging spikes.",
    description:
      "Automated intake agents monitor dozens of verified streams simultaneously, clustering duplicate dispatches into unified story candidates scored by velocity, geographic relevance, and editorial weight.",
    highlights: [
      "Real-time multi-feed clustering & deduplication",
      "Automated 11-category beat classification",
      "Dynamic priority scoring for Breaking vs. Standard queues",
    ],
    metrics: [
      { label: "Categories Covered", value: "11+ Beats" },
      { label: "Signal Detection", value: "< 5 sec" },
    ],
  },
  {
    id: "verification",
    code: "02 // VERIFICATION",
    title: "Multi-Source Verification & Fact-Checking",
    tagline: "Zero-hallucination guardrails before a single frame is rendered.",
    description:
      "Every story candidate undergoes automated multi-source triangulation. Dates, names, figures, and quotes are bound to primary references, quarantining unconfirmed claims prior to editorial review.",
    highlights: [
      "3+ independent source corroboration baseline",
      "Automated claim-to-citation ledger generation",
      "Contradiction & rumor suppression checkpoints",
    ],
    metrics: [
      { label: "Citation Grounding", value: "100% Traced" },
      { label: "False Claim Gate", value: "Pre-Draft" },
    ],
  },
  {
    id: "editorial",
    code: "03 // EDITORIAL",
    title: "Automated Newsroom & Editorial Management",
    tagline: "AI speed paired with accountable Human-in-the-Loop authority.",
    description:
      "Structured newsroom states move stories smoothly from AI draft to human editor review. Editors inspect verified facts, approve publication, or trigger instant targeted AI revisions with full audit logging.",
    highlights: [
      "Interactive Approve / Request Revision editorial gate",
      "Versioned script diffs & editorial audit trail",
      "Role-aware escalation for sensitive & legal beats",
    ],
    metrics: [
      { label: "Editorial Control", value: "Human Sign-Off" },
      { label: "Revision Loop", value: "Instant" },
    ],
  },
  {
    id: "multimedia",
    code: "04 // PRODUCTION",
    title: "AI-Powered Multimedia Production",
    tagline: "Broadcast-grade 2D/3D motion, voice-over & adaptive templates.",
    description:
      "Approved stories trigger automated visual assembly across 16:9 widescreen explainers, 9:16 kinetic vertical reels, and 1:1 graphics—paired with neural voice synthesis, music stems, and word-synced captions.",
    highlights: [
      "Automated 2D/3D motion graphics & lower-third kits",
      "Broadcast-calibrated neural voice-over & audio ducking",
      "Frame-accurate animated subtitles & brand styling",
    ],
    metrics: [
      { label: "Render Formats", value: "16:9 / 9:16 / 1:1" },
      { label: "Audio Standard", value: "-14 LUFS" },
    ],
  },
  {
    id: "distribution",
    code: "05 // DISTRIBUTION",
    title: "Multi-Platform Social Media Distribution",
    tagline: "Native formatting & synchronized publishing across 6–8 platforms.",
    description:
      "Rather than cross-posting identical files, the distribution layer tailors video length, aspect ratio, thumbnails, captions, and hashtags natively for YouTube, Shorts, Reels, TikTok, X, Facebook, and LinkedIn.",
    highlights: [
      "Unified scheduling calendar with timezone optimization",
      "Platform-native metadata, hashtags & pinned citations",
      "Simultaneous API dispatch & live link verification",
    ],
    metrics: [
      { label: "Target Channels", value: "6–8 Platforms" },
      { label: "Manual Re-Exports", value: "Zero" },
    ],
  },
  {
    id: "breaking",
    code: "06 // REAL-TIME",
    title: "Real-Time Breaking News Automation",
    tagline: "Dedicated express lane when every second matters.",
    description:
      "High-urgency triggers bypass standard scheduling holds, switch templates to Breaking Red-Alert graphics, enforce strict confirmed-facts-only scripting, and route editors a one-click fast approval alert.",
    highlights: [
      "Automated Breaking News queue preemption",
      "Rapid 45-second vertical & flash social graphic generation",
      "Live 60-second telemetry loop for developing updates",
    ],
    metrics: [
      { label: "Flash Dispatch", value: "< 3 min End-to-End" },
      { label: "Queue Priority", value: "Immediate" },
    ],
  },
  {
    id: "orchestration",
    code: "07 // ORCHESTRATION",
    title: "AI Workflow Orchestration & Automation",
    tagline: "Stateful 13-stage agent choreography with built-in QA recovery.",
    description:
      "Specialized AI agents operate as a deterministic state machine across all 13 stages—handling retries, asset handoffs, quality gates, and newsroom memory updates cleanly without brittle manual glue.",
    highlights: [
      "Deterministic 13-stage state machine with fallback retries",
      "Automated frame, audio & caption QA before dispatch",
      "Continuous feedback loop from analytics into memory",
    ],
    metrics: [
      { label: "Pipeline Stages", value: "13 Connected" },
      { label: "QA Verification", value: "Automated" },
    ],
  },
];

export const PLATFORM_FORMATS: PlatformAdaptationFormat[] = [
  {
    id: "youtube",
    label: "YouTube 16:9 Documentary / 2D / 3D",
    aspectLabel: "16:9 WIDESCREEN",
    aspectRatioClass: "aspect-video",
    duration: "4:00 – 8:30 min",
    platforms: ["YouTube Main", "Embedded News Portal", "LinkedIn Native"],
    visualStyle:
      "Broadcast 2D/3D explainer scenes, animated data maps, full lower-thirds, and multi-chapter pacing.",
    audioVoiceover:
      "Full documentary AI voice narration (-16 LUFS) with dynamic ambient underscore & subtle transition SFX.",
    captionsStyle:
      "Clean broadcast-standard bottom subtitles (.srt) with chapter markers & source overlay badges.",
    sampleTitle:
      "How Regional Grid Reforms Are Reshaping Energy Costs Across 4 Cities | Full Visual Breakdown",
    sampleCopy:
      "A verified multi-source breakdown of the new regulatory framework, infrastructure timelines, and what the numbers mean over the next 18 months.",
    hashtags: ["#NewsExplainer", "#VisualJournalism", "#PolicyBreakdown", "#DataStory"],
  },
  {
    id: "shorts",
    label: "Shorts / Reels 9:16 Vertical",
    aspectLabel: "9:16 VERTICAL",
    aspectRatioClass: "aspect-[9/16]",
    duration: "45 – 60 sec",
    platforms: ["YouTube Shorts", "Instagram Reels", "TikTok", "Snapchat Spotlight"],
    visualStyle:
      "3-second kinetic hook frame, punch-in 3D/motion callouts, safe-zone centered framing avoiding UI overlays.",
    audioVoiceover:
      "High-clarity brisk broadcast voice-over (-14 LUFS) with rhythmic beat-synced ducking.",
    captionsStyle:
      "Word-by-word highlighted kinetic captions centered above lower UI safe margins.",
    sampleTitle: "3 Key Shifts Just Announced — Verified in 50 Seconds",
    sampleCopy:
      "Verified across 4 official releases: here is what changed today, who is affected first, and the exact timeline ahead.",
    hashtags: ["#BreakingUpdate", "#NewsShorts", "#QuickBrief", "#VerifiedNews"],
  },
  {
    id: "social",
    label: "Social Feed 1:1 Graphics & Copy",
    aspectLabel: "1:1 CAROUSEL & CARD",
    aspectRatioClass: "aspect-square",
    duration: "Static / 15s Motion Card",
    platforms: ["Instagram Feed", "X / Twitter", "Facebook", "LinkedIn", "Threads"],
    visualStyle:
      "High-contrast editorial headline card, multi-slide key-fact carousel, and crisp source citation footer.",
    audioVoiceover:
      "Optional subtle 15s ambient pulse loop for animated feed cards; silent-first visual hierarchy.",
    captionsStyle:
      "Platform-calibrated post copy: concise bullet takeaways for X/Threads, executive context for LinkedIn.",
    sampleTitle: "KEY TAKEAWAYS // VERIFIED BRIEFING",
    sampleCopy:
      "Slide 1: The core announcement. Slide 2: Verified data comparison. Slide 3: Direct impact & next dates. Full cited sources linked below.",
    hashtags: ["#DailyBriefing", "#FactChecked", "#MediaIntelligence", "#Headlines"],
  },
];

export const ADVANCED_FEATURES: AdvancedFeatureItem[] = [
  {
    id: "memory",
    code: "ADV // 01",
    title: "AI Newsroom Memory",
    subtitle: "Longitudinal story graph & entity context",
    description:
      "Retains every verified fact, timeline, quote, and prior visual asset across months of reporting so new stories automatically link back to accurate historical context.",
    liveExample:
      "Auto-attaches 3 previous policy milestones from March & July archives into today's script brief.",
    impactMetric: "Zero context amnesia",
  },
  {
    id: "followup",
    code: "ADV // 02",
    title: "Automated Follow-up Coverage",
    subtitle: "Event-driven story continuation",
    description:
      "Tracks open stories and court/policy deadlines. When a new official update lands, the system triggers a structured Part-2 update without starting research from scratch.",
    liveExample:
      "Detects appellate ruling 14 days after initial report -> spawns 'Update' reel referencing verified Part 1.",
    impactMetric: "Continuous story arcs",
  },
  {
    id: "priority",
    code: "ADV // 03",
    title: "Smart Priority Engine",
    subtitle: "Dynamic compute & queue allocation",
    description:
      "Weighs signal velocity, category criticality, and audience impact in real time to decide whether a story preempts render queues as Breaking News or enters scheduled Standard slots.",
    liveExample:
      "Breaking weather advisory jumps ahead of 6 queued evergreen explainers with instant editor ping.",
    impactMetric: "Optimal SLA routing",
  },
  {
    id: "multilingual",
    code: "ADV // 04",
    title: "Multilingual News Production",
    subtitle: "Culturally accurate multi-language output",
    description:
      "Adapts verified scripts, phonetic pronunciation rules, voice-over synthesis, and typography direction (including RTL/LTR layouts) to reach regional and global audiences simultaneously.",
    liveExample:
      "Single verified brief outputs English 16:9 broadcast cut + localized regional Shorts with synced captions.",
    impactMetric: "Parallel global reach",
  },
  {
    id: "adaptation",
    code: "ADV // 05",
    title: "Platform-Specific Adaptation",
    subtitle: "Native hooks, pacing & safe-zone framing",
    description:
      "Re-architects narrative pacing, aspect ratios, thumbnail hierarchy, and hashtag strategy per platform instead of forcing one horizontal export onto vertical feeds.",
    liveExample:
      "Generates 16:9 analytical opener for YouTube while cutting a 2.5s visual hook for Reels & TikTok.",
    impactMetric: "Native engagement fit",
  },
  {
    id: "qa",
    code: "ADV // 06",
    title: "Automated Quality Assurance",
    subtitle: "Pre-flight frame, audio & claim audit",
    description:
      "Runs deterministic technical and editorial QA checks—verifying subtitle sync, safe margins, audio loudness, source citations, and policy compliance before publishing.",
    liveExample:
      "Catches 120ms caption drift and missing source credit in Stage 10, auto-re-syncing before dispatch.",
    impactMetric: "99.8% release hygiene",
  },
];
