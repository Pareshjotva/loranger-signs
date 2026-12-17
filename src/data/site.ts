export const site = {
  name: "Loranger Signs",
  tagline: "Full-service interior design for spaces that work beautifully",
  description:
    "Loranger Signs is a full-service interior design studio for homes, hospitality, and workplaces. We shape functional layouts, material palettes, and spatial identity so every room feels intentional and ready to live in.",
};

export const contact = {
  phone: "+1 (415) 555-0184",
  email: "hello@lorangersigns.com",
  address: "2148 Market Street, Suite 4B",
  city: "San Francisco, CA 94114",
  hours: "Mon–Fri 9:00–18:00 · Sat by appointment",
  mapNote: "Studio visits by appointment only",
};

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Portfolio" },
  { href: "#process", label: "Process" },
  { href: "#clients", label: "Clients" },
  { href: "#contact", label: "Contact" },
] as const;

export const images = {
  heroOffice:
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2000&q=80",
  heroLiving:
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=80",
  heroKitchen:
    "https://images.unsplash.com/photo-1556912173-46c336c7fd55?auto=format&fit=crop&w=2000&q=80",
  heroBedroom:
    "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=2000&q=80",
  heroLobby:
    "https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=2000&q=80",
  heroDining:
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=2000&q=80",
  detail1:
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80",
  detail2:
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1400&q=80",
  detail3:
    "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1400&q=80",
  detail4:
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80",
  detail5:
    "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=80",
  detail6:
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
  bath:
    "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1400&q=80",
  hallway:
    "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1400&q=80",
};

export const services = [
  {
    title: "Residential Interiors",
    body: "Full-home planning, furniture layouts, and finishes that feel calm and collected.",
    image: images.heroLiving,
  },
  {
    title: "Kitchen & Bath",
    body: "Hardworking wet rooms with beautiful stone, lighting, and storage.",
    image: images.heroKitchen,
  },
  {
    title: "Hospitality Spaces",
    body: "Lobbies, suites, and dining rooms with wayfinding and brand-forward finishes.",
    image: images.heroLobby,
  },
  {
    title: "Workplace Design",
    body: "Offices and studios that balance focus, collaboration, and client impression.",
    image: images.heroOffice,
  },
  {
    title: "Material Direction",
    body: "Stone, timber, metal, and textile systems selected for light and longevity.",
    image: images.detail2,
  },
  {
    title: "Styling & Handover",
    body: "Final layer, install oversight, and care guides so the room is ready day one.",
    image: images.detail3,
  },
];

export const projects = [
  {
    title: "Harbor Loft",
    type: "Residence",
    year: "2025",
    duration: "14 weeks",
    note: "Open-plan living with oak millwork and soft plaster walls.",
    image: images.heroLiving,
  },
  {
    title: "Atelier North",
    type: "Studio",
    year: "2024",
    duration: "10 weeks",
    note: "Gallery-quiet walls, concrete floors, and daylight-first planning.",
    image: images.heroDining,
  },
  {
    title: "Maison Vale",
    type: "Boutique Hotel",
    year: "2024",
    duration: "5 months",
    note: "Lobby sequences, suite finishes, and soft-lit corridor moments.",
    image: images.heroLobby,
  },
  {
    title: "Cedar Court",
    type: "Residence",
    year: "2023",
    duration: "16 weeks",
    note: "Warm timber volumes with custom cabinetry and entry identity.",
    image: images.detail1,
  },
  {
    title: "Solace Clinic",
    type: "Healthcare",
    year: "2023",
    duration: "12 weeks",
    note: "Calming stone corridors and discreet room wayfinding.",
    image: images.hallway,
  },
  {
    title: "Kinfolk House",
    type: "Residence",
    year: "2022",
    duration: "11 weeks",
    note: "Soft plaster walls and a sculptural foyer.",
    image: images.detail3,
  },
];

export const process = [
  {
    step: "01",
    title: "Discover",
    body: "Site visit, brief, lifestyle mapping, and constraints.",
    image: images.hallway,
  },
  {
    step: "02",
    title: "Compose",
    body: "Layouts, material boards, and mood studies.",
    image: images.detail2,
  },
  {
    step: "03",
    title: "Refine",
    body: "Client reviews, lighting tests, and detailing.",
    image: images.detail4,
  },
  {
    step: "04",
    title: "Craft",
    body: "Procurement, fabrication, and install coordination.",
    image: images.detail6,
  },
  {
    step: "05",
    title: "Reveal",
    body: "Styling, photography, and care guides at handover.",
    image: images.heroDining,
  },
];

export const clients = [
  { name: "Vale Hotels", mark: "VH" },
  { name: "North Atelier", mark: "NA" },
  { name: "Cedar Living", mark: "CL" },
  { name: "Harbor Co.", mark: "HC" },
  { name: "Solace Group", mark: "SG" },
  { name: "Kinfolk Estates", mark: "KE" },
  { name: "Form & Field", mark: "FF" },
  { name: "Lumen House", mark: "LH" },
];

export const testimonials = [
  {
    quote:
      "Loranger turned our lobby into a quiet landmark. Guests notice the materials before they notice the logo.",
    author: "Elena Vale",
    role: "Creative Director, Maison Vale",
    image: images.heroLobby,
  },
  {
    quote:
      "Clear process, beautiful boards, and a finished home that feels authored — not assembled.",
    author: "Marcus Chen",
    role: "Founder, Atelier North",
    image: images.heroDining,
  },
  {
    quote:
      "Professional from first visit to install. Our kitchen and living rooms finally work as one.",
    author: "Priya & Adam Cole",
    role: "Homeowners, Harbor Loft",
    image: images.heroLiving,
  },
];

export const stats = [
  { value: "120+", label: "Interiors delivered" },
  { value: "18", label: "Years of craft" },
  { value: "250+", label: "Rooms completed" },
  { value: "98%", label: "Client satisfaction" },
];

export const faq = [
  {
    q: "Do you handle procurement and install?",
    a: "Yes. We specify vendors, oversee fabrication, and coordinate install with your GC or our preferred partners.",
  },
  {
    q: "Can you work outside San Francisco?",
    a: "We begin with a site visit when possible, then continue via boards, samples, and remote reviews.",
  },
  {
    q: "What is a typical timeline?",
    a: "Most residential projects run 10–16 weeks from discovery to install, depending on lead times.",
  },
  {
    q: "Do you offer complimentary consultations?",
    a: "Yes — a short intro call to learn your goals, then a paid discovery visit if we are a fit.",
  },
];

export const variants = [
  {
    id: "studio",
    href: "/",
    homeLabel: "Home 1",
    label: "Studio",
    short: "01",
    description: "Clean portfolio hero — Jennifer Buchanan style",
  },
  {
    id: "refit",
    href: "/gallery",
    homeLabel: "Home 2",
    label: "Refit",
    short: "02",
    description: "Conversion landing — Refit Framer style",
  },
  {
    id: "editorial",
    href: "/editorial",
    homeLabel: "Home 3",
    label: "Editorial",
    short: "03",
    description: "Large image storytelling portfolio",
  },
  {
    id: "split",
    href: "/spatial",
    homeLabel: "Home 4",
    label: "Split",
    short: "04",
    description: "Alternating image / text case studies",
  },
  {
    id: "services",
    href: "/materials",
    homeLabel: "Home 5",
    label: "Services",
    short: "05",
    description: "Service-led renovation landing",
  },
  {
    id: "gallery",
    href: "/kinetic",
    homeLabel: "Home 6",
    label: "Gallery",
    short: "06",
    description: "Dark photographic showcase",
  },
] as const;

export type VariantId = (typeof variants)[number]["id"];
