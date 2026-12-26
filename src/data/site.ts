export const SITE_INFO = {
  name: "Dependent Force",
  tagline: "Disciplined Protection. Rapid Response. Total Peace of Mind.",
  academyName: "Dependent Security Training Academy",
  phoneDisplay: "01877-739353",
  phoneHref: "tel:+8801877739353",
  whatsappNumber: "8801877739353",
  email: "dependentforce@gmail.com",
  emailHref: "mailto:dependentforce@gmail.com",
  addressLines: [
    "Holding No. 257/A, Kalshi Road,",
    "Matikata, Manikdi, Dhaka Cantonment,",
    "Dhaka-1206",
  ],
  addressFull:
    "Holding No. 257/A, Kalshi Road, Matikata, Manikdi, Dhaka Cantonment, Dhaka-1206",
  mapQuery:
    "Holding No. 257/A, Kalshi Road, Matikata, Manikdi, Dhaka Cantonment, Dhaka-1206, Bangladesh",
  logo: "/images/logo.jpeg",
};

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  badge: string;
  headline: string;
  subheadline: string;
  caption: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "vip",
    image: "/images/vip-escort-hero.jpg",
    alt: "Dependent Force VIP sedan flanked by red-beret motorcycle escort officers",
    badge: "VIP Protection & Rapid Escort",
    headline: "Trusted Security That Stands On Guard 24/7",
    subheadline:
      "Headquartered in Dhaka Cantonment, Dependent Force deploys rigorously trained security guards, VIP escort squads, female officers, and fire-certified supervisors for businesses, factories, and residences across Bangladesh.",
    caption: "Motorcade VIP Escort Unit",
  },
  {
    id: "parade",
    image: "/images/force-parade-salute.jpg",
    alt: "Dependent Force platoon led by red-beret commander saluting in formation",
    badge: "Trained & Disciplined Force",
    headline: "Military-Grade Discipline. Corporate Professionalism.",
    subheadline:
      "Every officer completes structured drill, access control, communication, and emergency response training at our in-house Dependent Security Training Academy before deployment.",
    caption: "Force Parade & Inspection",
  },
  {
    id: "convoy",
    image: "/images/vip-convoy.jpg",
    alt: "Dependent Force motorcycle convoy escorting an executive vehicle",
    badge: "Fast Mobilization Across Dhaka",
    headline: "Always Alert. Always Accountable. Ready To Respond.",
    subheadline:
      "Dedicated supervisors conduct unannounced day and night site inspections supported by continuous radio dispatch and instant standby replacement coverage.",
    caption: "Mobile Rapid Response Squad",
  },
];

export const OPERATIONAL_STATS = [
  { value: "24/7", label: "Active Monitoring & Dispatch" },
  { value: "100%", label: "Background-Verified Personnel" },
  { value: "4-Tier", label: "Parade, Fire & VIP Training" },
  { value: "Dhaka HQ", label: "Cantonment Command Center" },
];

export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  image: string;
  alt: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "corporate-industrial",
    title: "Corporate & Industrial Guarding",
    category: "Core Guarding",
    description:
      "Round-the-clock uniformed protection for corporate headquarters, manufacturing plants, garments factories, warehouses, banks, and residential complexes.",
    highlights: ["Gate & perimeter control", "Visitor & vehicle logbooks", "Shift-handover accountability"],
    image: "/images/industrial-guards.jpg",
    alt: "Dependent Force guards standing in crisp formation outside an industrial facility",
  },
  {
    id: "vip-escort",
    title: "VIP Protection & Motorcycle Escort",
    category: "Executive Unit",
    description:
      "High-profile close protection and motorized escort squads in distinctive red berets for corporate directors, diplomats, delegations, and special events.",
    highlights: ["Route & arrival protocol", "Motorcycle escort riders", "Discreet close-protection detail"],
    image: "/images/vip-convoy.jpg",
    alt: "Red-beret motorcycle escort squad protecting an executive sedan",
  },
  {
    id: "female-officers",
    title: "Female Security Officers",
    category: "Specialized Squad",
    description:
      "Courteous, alert, and professionally trained female officers for offices, hospitals, shopping malls, educational campuses, and sensitive screening zones.",
    highlights: ["Executive lobby reception", "Female visitor screening", "Event crowd management"],
    image: "/images/female-security-team.jpg",
    alt: "Four uniformed Dependent Force female security officers standing at attention",
  },
  {
    id: "supervisors-radio",
    title: "Supervisors & Radio Control Officers",
    category: "Command & Control",
    description:
      "Experienced white-shirt and blue-shirt officers equipped with two-way radios to coordinate multi-post security operations, compliance, and rapid escalation.",
    highlights: ["Two-way radio coordination", "Surprise night inspections", "Daily incident reporting"],
    image: "/images/officers-white-radio.jpg",
    alt: "Two senior security supervisors holding walkie-talkie radios",
  },
  {
    id: "access-screening",
    title: "Access Control & Body Screening",
    category: "Threat Prevention",
    description:
      "Systematic entry-point frisking, handheld metal detector screening, and material pass verification designed to prevent unauthorized entry and loss.",
    highlights: ["Metal detector screening", "Parcel & baggage checks", "Controlled zone clearance"],
    image: "/images/access-screening.jpg",
    alt: "Security guard conducting a metal detector body screening demonstration",
  },
  {
    id: "hospitality-support",
    title: "Hospitality & Office Support Staff",
    category: "Facility Services",
    description:
      "Presentable, uniformed office assistants, tea-boys, pantry servers, and front-desk support staff vetted to maintain seamless workplace standards.",
    highlights: ["Executive pantry service", "Meeting room readiness", "Trusted vetted staff"],
    image: "/images/hospitality-staff.jpg",
    alt: "Uniformed Dependent Force hospitality and pantry support staff carrying serving trays",
  },
];

export interface TrainingModule {
  id: string;
  tabLabel: string;
  title: string;
  summary: string;
  bullets: string[];
  image: string;
  alt: string;
  secondaryImages: { src: string; alt: string }[];
}

export const TRAINING_MODULES: TrainingModule[] = [
  {
    id: "parade",
    tabLabel: "Parade & Discipline",
    title: "Daily Drill, Turnout & Chain of Command",
    summary:
      "Discipline begins before the first shift. Every recruit passes structured parade drill, uniform turnout inspection, saluting protocol, and verbal briefing sessions led by senior instructors.",
    bullets: [
      "Morning parade, physical fitness, and posture training",
      "Strict uniform, badge, and ID-card turnout inspections",
      "Clear post-order memorization and handover protocol",
      "Professional greeting and visitor etiquette",
    ],
    image: "/images/field-briefing.jpg",
    alt: "Instructor briefing a lined-up squad of Dependent Force guards outdoors",
    secondaryImages: [
      { src: "/images/rooftop-briefing-grey.jpg", alt: "Rooftop shift briefing for grey-uniform squad" },
      { src: "/images/rooftop-briefing-navy.jpg", alt: "Rooftop shift briefing for navy-uniform squad" },
      { src: "/images/drill-ground.jpg", alt: "Outdoor parade drill ground training" },
    ],
  },
  {
    id: "fire",
    tabLabel: "Fire Safety & Rescue",
    title: "Practical Fire Extinguisher & Evacuation Drills",
    summary:
      "Our guards are trained not only to deter intrusion but to act first in a fire emergency. Live extinguisher handling, hazard recognition, and safe evacuation drills are core academy requirements.",
    bullets: [
      "Hands-on PASS method extinguisher operation",
      "Live fire suppression and smoke response exercises",
      "Emergency exit management and crowd evacuation",
      "Fire class identification (electrical, fuel, solid)",
    ],
    image: "/images/fire-drill-hands-on.jpg",
    alt: "Instructor guiding a guard through hands-on fire extinguisher operation",
    secondaryImages: [
      { src: "/images/live-fire-suppression.jpg", alt: "Live fire suppression extinguisher drill" },
      { src: "/images/fire-safety-briefing.jpg", alt: "Fire safety instructor demonstrating extinguisher to guards" },
      { src: "/images/rooftop-fire-vest.jpg", alt: "Dependent Force vest instructor teaching fire safety on rooftop" },
    ],
  },
  {
    id: "vip",
    tabLabel: "VIP & Protocol",
    title: "Executive Escort, Honor Salute & Reception",
    summary:
      "Special-duty officers assigned to corporate executives and VIP guests undergo close-protection formation training, vehicle arrival clearance, escort riding, and ceremonial honor guard etiquette.",
    bullets: [
      "Coordinated honor guard saluting and reception lines",
      "Vehicle door-control and departure clearance",
      "Motorcycle escort positioning and communication",
      "Situational awareness around VIP entry points",
    ],
    image: "/images/vip-departure.jpg",
    alt: "Red-beret honor guard saluting an executive departing a corporate building",
    secondaryImages: [
      { src: "/images/vip-entrance-salute.jpg", alt: "Guards saluting as a VIP enters glass corporate doors" },
      { src: "/images/vip-handshake.jpg", alt: "Executive greeting the Dependent Force VIP escort team" },
      { src: "/images/vip-escort-hero.jpg", alt: "VIP sedan protected by four motorcycle escort officers" },
    ],
  },
  {
    id: "screening",
    tabLabel: "Screening & Patrol",
    title: "Access Control, Frisking & Site Inspections",
    summary:
      "Officers practice realistic gate-control scenarios including handheld metal detector sweeps, vehicle checks, radio escalation, and supervisory compliance audits on active sites.",
    bullets: [
      "Respectful, thorough handheld detector body sweeps",
      "Vehicle undercarriage and cargo verification basics",
      "Incident logging and chain-of-command reporting",
      "On-site supervisory audits and refresher coaching",
    ],
    image: "/images/access-screening.jpg",
    alt: "Metal detector body screening exercise during guard training",
    secondaryImages: [
      { src: "/images/supervisor-inspection.jpg", alt: "Management and radio officers coordinating during field inspection" },
      { src: "/images/site-inspection.jpg", alt: "Operations officer inspecting guards on duty" },
      { src: "/images/officers-blue-radio.jpg", alt: "Officers demonstrating radio communication posture" },
    ],
  },
];

export const FORCE_DIVISIONS = [
  {
    title: "Honor & Ceremonial Guard",
    code: "UNIT 01",
    description:
      "Full navy uniform division trained in synchronized saluting, lobby reception, and high-visibility corporate representation.",
    image: "/images/honor-guard-salute.jpg",
    alt: "Four navy-uniformed Dependent Force guards saluting in unison",
  },
  {
    title: "All-Weather Patrol Squad",
    code: "UNIT 02",
    description:
      "Equipped with olive and charcoal tactical vests for winter nights, outdoor industrial perimeters, and long-hour gate duty.",
    image: "/images/winter-guard-squad.jpg",
    alt: "Six Dependent Force guards wearing cold-weather tactical vests",
  },
  {
    title: "Executive Supervisory Corps",
    code: "UNIT 03",
    description:
      "Senior white-shirt and light-blue shirt officers overseeing attendance, radio checks, and client liaison across sites.",
    image: "/images/supervisors-lineup.jpg",
    alt: "Four Dependent Force senior supervisors standing at attention",
  },
  {
    title: "Women's Security Division",
    code: "UNIT 04",
    description:
      "Dedicated female officers combining polished hospitality presentation with trained security vigilance and screening expertise.",
    image: "/images/female-security-team.jpg",
    alt: "Uniformed female security officers standing at attention",
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    title: "Zero-Tolerance Vetting",
    description:
      "Every recruit undergoes NID verification, police clearance check, reference confirmation, and medical fitness screening before onboarding.",
  },
  {
    title: "In-House Training Academy",
    description:
      "Hands-on parade, fire fighting, first response, access screening, and communication drills run by experienced field instructors.",
  },
  {
    title: "24/7 Surprise Inspections",
    description:
      "Mobile supervisory teams conduct unannounced day and night site audits to enforce alertness, turnout, and logbook discipline.",
  },
  {
    title: "Instant Guard Replacement",
    description:
      "Standby reserve personnel stationed at our Dhaka Cantonment headquarters ensure uninterrupted post coverage at all times.",
  },
  {
    title: "Fire & Emergency Ready",
    description:
      "On-duty guards are drilled in fire extinguisher operation, crowd evacuation, and immediate emergency escalation protocols.",
  },
  {
    title: "Direct Management Access",
    description:
      "Clients get transparent communication with senior operations leadership — fast issue resolution without bureaucratic delays.",
  },
];

export type GalleryCategory =
  | "All"
  | "VIP Escort"
  | "Operations"
  | "Fire Training"
  | "Team & Parade";

export interface GalleryItem {
  src: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  alt: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All",
  "VIP Escort",
  "Operations",
  "Fire Training",
  "Team & Parade",
];

export interface VideoItem {
  id: string;
  src: string;
  poster: string;
  title: string;
  category: string;
  duration: string;
  description: string;
}

export const GALLERY_VIDEOS: VideoItem[] = [
  {
    id: "recruit-parade-drill",
    src: "/videos/recruit-parade-drill.mp4",
    poster: "/images/video-parade-drill-poster.jpg",
    title: "Recruit Parade & Drill Commands",
    category: "Parade & Drill",
    duration: "0:17",
    description:
      "Newly recruited Dependent Force personnel practicing structured attention and stand-at-ease commands on the training ground.",
  },
  {
    id: "recruit-inspection-briefing",
    src: "/videos/recruit-inspection-briefing.mp4",
    poster: "/images/video-inspection-poster.jpg",
    title: "Management & Client Inspection Briefing",
    category: "Inspection",
    duration: "1:02",
    description:
      "Senior leadership and client representatives inspecting a new recruit batch, reviewing saluting turnout, and briefing duty standards.",
  },
];

export interface FeaturedInspectionPhoto {
  id: string;
  src: string;
  title: string;
  category: string;
  description: string;
  alt: string;
}

export const TRAINING_INSPECTION_PHOTOS: FeaturedInspectionPhoto[] = [
  {
    id: "rooftop-squad-lineup",
    src: "/images/rooftop-squad-lineup.jpg",
    title: "Uniformed Squad Inspection Lineup",
    category: "Inspection Photo",
    description:
      "Twelve uniformed Dependent Force guards in grey and navy duty dress standing at attention during rooftop turnout inspection.",
    alt: "Twelve uniformed Dependent Force security guards in grey and navy uniforms standing at attention on a rooftop",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    src: "/images/vip-escort-hero.jpg",
    title: "VIP Sedan & Motorcycle Escort",
    category: "VIP Escort",
    alt: "Dependent Force black VIP sedan flanked by four motorcycle escort riders in red berets",
  },
  {
    src: "/images/force-parade-salute.jpg",
    title: "Force Parade & Salute",
    category: "Team & Parade",
    alt: "Dependent Force platoon led by red-beret commander saluting in formation",
  },
  {
    src: "/images/vip-convoy.jpg",
    title: "Rapid Response Convoy",
    category: "VIP Escort",
    alt: "Motorcycle escort unit advancing in front of an executive sedan",
  },
  {
    src: "/images/team-management.jpg",
    title: "Leadership & Operations Force",
    category: "Team & Parade",
    alt: "Dependent Force management team standing with uniformed guards and escort officers",
  },
  {
    src: "/images/vip-departure.jpg",
    title: "Executive Departure Protocol",
    category: "VIP Escort",
    alt: "Red-beret guards saluting as executive exits building to waiting car",
  },
  {
    src: "/images/industrial-guards.jpg",
    title: "Industrial Facility Guard Lineup",
    category: "Operations",
    alt: "Uniformed security guards lined up outside an industrial compound",
  },
  {
    src: "/images/fire-drill-hands-on.jpg",
    title: "Hands-On Extinguisher Drill",
    category: "Fire Training",
    alt: "Supervisor training guard to aim a fire extinguisher during outdoor drill",
  },
  {
    src: "/images/vip-entrance-salute.jpg",
    title: "Corporate Entrance Honor Guard",
    category: "VIP Escort",
    alt: "Four red-beret officers saluting VIP entering glass corporate entrance",
  },
  {
    src: "/images/field-briefing.jpg",
    title: "Morning Duty Briefing",
    category: "Operations",
    alt: "Field instructor briefing a squad of guards before shift deployment",
  },
  {
    src: "/images/live-fire-suppression.jpg",
    title: "Live Fire Suppression Exercise",
    category: "Fire Training",
    alt: "Training officer extinguishing a live controlled fire with dry powder spray",
  },
  {
    src: "/images/access-screening.jpg",
    title: "Metal Detector Body Screening",
    category: "Operations",
    alt: "Security officer practicing handheld metal detector screening",
  },
  {
    src: "/images/fire-safety-briefing.jpg",
    title: "Fire Safety Equipment Orientation",
    category: "Fire Training",
    alt: "Instructor explaining fire extinguisher safety to lined-up guards",
  },
  {
    src: "/images/vip-handshake.jpg",
    title: "Client & Guard Inspection",
    category: "VIP Escort",
    alt: "Corporate executive shaking hands with red-beret escort team",
  },
  {
    src: "/images/supervisor-inspection.jpg",
    title: "Supervisory Field Coordination",
    category: "Operations",
    alt: "Senior officers and client leadership discussing site security operations",
  },
  {
    src: "/images/rooftop-fire-vest.jpg",
    title: "Rooftop Fire Readiness Training",
    category: "Fire Training",
    alt: "Dependent Force instructor demonstrating extinguisher pins to rooftop squad",
  },
  {
    src: "/images/female-security-team.jpg",
    title: "Female Security Officers Squad",
    category: "Team & Parade",
    alt: "Four Dependent Force female security officers in formal vest uniforms",
  },
  {
    src: "/images/fire-training-outdoor.jpg",
    title: "Practical Fire Response Squad",
    category: "Fire Training",
    alt: "Outdoor demonstration of fire extinguisher operation with full squad watching",
  },
  {
    src: "/images/winter-guard-squad.jpg",
    title: "All-Weather Guard Deployment",
    category: "Team & Parade",
    alt: "Six guards in navy and grey uniforms wearing tactical jackets",
  },
  {
    src: "/images/recruit-drill-briefing.jpg",
    title: "Recruit Squad Drill Briefing",
    category: "Team & Parade",
    alt: "Dependent Force instructor briefing newly recruited guards lined up on the outdoor training turf",
  },
  {
    src: "/images/recruit-formation-turf.jpg",
    title: "New Recruit Formation Training",
    category: "Team & Parade",
    alt: "Uniformed instructor inspecting a formation of new recruits wearing Dependent Force caps",
  },
];
