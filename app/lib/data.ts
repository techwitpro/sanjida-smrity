export const links = {
  fiverr: "https://www.fiverr.com/sanjidasmrity",
  behance: "https://www.behance.net/sanjidasmrity",
  linkedin: "https://bd.linkedin.com/in/sanjidasmrity272",
  instagram: "https://www.instagram.com/smritys717/",
  techwitpro: "https://www.instagram.com/techwitpro/",
};

export const stats = [
  { value: 2320, suffix: "+", label: "projects delivered" },
  { value: 74, suffix: "", label: "countries served" },
  { value: 1419, suffix: "", label: "Fiverr reviews" },
  { value: 6, suffix: "+", label: "years designing" },
];

export type Project = {
  slug: string;
  title: string;
  brand: string;
  industry: string;
  type: string;
  image: string;
  tint: string;
  url: string;
};

export const projects: Project[] = [
  {
    slug: "morqo",
    title: "Morqo",
    brand: "Furniture brand identity",
    industry: "Furniture & Interiors",
    type: "Brand Identity",
    image: "/work/morqo.png",
    tint: "#c8623d",
    url: "https://www.behance.net/gallery/257346807/Morqo-Furniture-Brand-Identity-Design",
  },
  {
    slug: "recola",
    title: "Recola",
    brand: "Freshness, reimagined",
    industry: "Beverage",
    type: "Packaging & Branding",
    image: "/work/recola.jpg",
    tint: "#e2557a",
    url: "https://www.behance.net/gallery/254960927/Recola-Energy-Drinks-Freshness-Reimagined",
  },
  {
    slug: "nuviacare",
    title: "NuviàCare",
    brand: "Luxury skincare branding & UI/UX",
    industry: "Beauty & Skincare",
    type: "Branding + Website",
    image: "/work/skincare.jpg",
    tint: "#d9a497",
    url: "https://www.behance.net/gallery/247963387/Luxury-Skincare-Branding-and-UIUX",
  },
  {
    slug: "nurox",
    title: "Nurox",
    brand: "Modern technology brand identity",
    industry: "Technology",
    type: "Brand Identity",
    image: "/work/nurox.jpg",
    tint: "#2350e8",
    url: "https://www.behance.net/gallery/252962091/Nurox-Modern-Technology-Brand-Identity",
  },
  {
    slug: "happydent",
    title: "Happydent",
    brand: "Dental wellness branding",
    industry: "Healthcare",
    type: "Branding & Social",
    image: "/work/flosscare.jpg",
    tint: "#ff6a3d",
    url: "https://www.behance.net/gallery/216015277/Floss-and-Care-Dental-Wellness-Branding",
  },
  {
    slug: "solitine",
    title: "Solitine",
    brand: "AI partner company branding",
    industry: "Artificial Intelligence",
    type: "Brand Identity",
    image: "/work/solitine.jpg",
    tint: "#7a5cff",
    url: "https://www.behance.net/gallery/216791231/SOLITINE-AI-Partner-Company-Branding",
  },
  {
    slug: "logofolio",
    title: "Logofolio '26",
    brand: "Logo & mark collection",
    industry: "Multiple",
    type: "Logo Design",
    image: "/work/logofolio.png",
    tint: "#2d1422",
    url: "https://www.behance.net/gallery/252272239/Logo-Mark-Logo-Folio-2026",
  },
  {
    slug: "legalsmart",
    title: "Legal Smart",
    brand: "Website UI/UX redesign",
    industry: "Legal Services",
    type: "UI/UX Design",
    image: "/work/legalsmart.jpg",
    tint: "#1f3b63",
    url: "https://www.behance.net/gallery/215901861/Legal-Smart-Website-UIUX-Redesign",
  },
  {
    slug: "olivine",
    title: "Olivine",
    brand: "Modern fashion e-commerce branding",
    industry: "Fashion",
    type: "Branding + E-commerce",
    image: "/work/fashion.jpg",
    tint: "#b48aa8",
    url: "https://www.behance.net/gallery/214916183/Modern-Fashion-e-Commerce-Branding-Design",
  },
  {
    slug: "studio360",
    title: "Studio360",
    brand: "Branding & website for architects",
    industry: "Architecture & Interiors",
    type: "Branding + Website",
    image: "/work/architects.jpg",
    tint: "#8a7a66",
    url: "https://www.behance.net/gallery/214296069/Branding-Website-for-Architects-and-Interior-design",
  },
];

export const reviews = [
  {
    name: "peonypetals",
    country: "United States",
    stars: 5,
    when: "4 weeks ago",
    service: "Book Cover Design",
    price: "$50",
    duration: "4 days",
    repeat: true,
    text: "Excellent experience! She was professional, responsive, and very easy to work with. She listened carefully to my instructions and made sure the final product aligned with my brand and vision. I would definitely work with her again.",
  },
  {
    name: "bryankr37",
    country: "United States",
    stars: 5,
    when: "2 months ago",
    service: "Menu Design",
    price: "$100–200",
    duration: "2 days",
    repeat: true,
    text: "Excellent work, very professional, she was very patient, worked with me until we got exactly what we wanted. Highly recommended for your tri-fold menu or any menu for your business — top class service.",
  },
  {
    name: "ranveerzzz",
    country: "New Zealand",
    stars: 5,
    when: "1 month ago",
    service: "Book Cover Design",
    price: "$50",
    duration: "4 days",
    repeat: true,
    text: "Absolutely loved the artwork! The designer was fast, easy to communicate with, and nailed the brief. The final design looked professional and exceeded my expectations. I'll definitely be back for more work.",
  },
  {
    name: "keesgoedhart",
    country: "Netherlands",
    stars: 4,
    when: "4 weeks ago",
    service: "Logo Design",
    price: "$100–200",
    duration: "2 weeks",
    repeat: false,
    text: "We had a good feeling from the start — down-to-earth and professional. They immediately understood what we were asking for, and the quote listed exactly what we could expect. A very pleasant experience.",
  },
  {
    name: "nekoneko902",
    country: "United States",
    stars: 5,
    when: "2 months ago",
    service: "Business Cards & Stationery",
    price: "$50",
    duration: "1 day",
    repeat: false,
    text: "Amazing to work with! Very quick response time and super fast delivery. She was pleasant and easy to work with, making the entire process quick and easy from start to finish. Amazing value for a beautiful result.",
  },
];

export const ratingBreakdown = [
  { stars: 5, count: 1331 },
  { stars: 4, count: 67 },
  { stars: 3, count: 13 },
  { stars: 2, count: 5 },
  { stars: 1, count: 3 },
];

export type Gig = {
  key: string;
  category: string;
  title: string;
  url: string;
  rating?: { value: string; count: string };
  from?: string;
};

const gigBase = "https://www.fiverr.com/sanjidasmrity/";

export const gigs: Record<string, Gig> = {
  identity: {
    key: "identity",
    category: "Logo & brand identity",
    title: "I will do custom minimalist logo, brand identity kit, and brand guidelines",
    url: gigBase + "create-business-logo-design-branding-kit-or-brand-identity-guidelines",
  },
  planner: {
    key: "planner",
    category: "Planners & journals",
    title: "I will design planner journal and calendar design",
    url: gigBase + "planner-journal-to-do-list-calendar-design",
    rating: { value: "4.8", count: "486" },
    from: "$10",
  },
  book: {
    key: "book",
    category: "Book & KDP covers",
    title: "I will design professional book cover, ebook cover and kdp book cover",
    url: gigBase + "design-your-book-cover-ebook-cover-recipe-book",
    rating: { value: "5.0", count: "217" },
    from: "$10",
  },
  ui: {
    key: "ui",
    category: "Website UI/UX",
    title: "I will design modern figma ui ux for saas website, web app, and landing page",
    url: gigBase + "do-flyer-design-trifold-brochure-design-annual-report-banner-postcard-catalog-co",
  },
  social: {
    key: "social",
    category: "Social media design",
    title: "Carousel posts and campaign graphics, designed for Instagram",
    url: "https://www.instagram.com/smritys717/",
  },
  packaging: {
    key: "packaging",
    category: "Packaging",
    title: "Recola: can design and launch campaign for a sparkling soda",
    url: "https://www.behance.net/gallery/254960927/Recola-Energy-Drinks-Freshness-Reimagined",
  },
};

export const fiverrProfile = {
  tagline: "Client is always right!",
  rating: "4.8",
  reviews: "1.4k",
  hourly: "$20",
  response: "1 hour",
  languages: "English, German, Spanish, Hindi",
};
export const tools = [
  { name: "Figma", short: "Fi", color: "#f24e1e" },
  { name: "Illustrator", short: "Ai", color: "#ff9a00" },
  { name: "Photoshop", short: "Ps", color: "#31a8ff" },
  { name: "InDesign", short: "Id", color: "#ff3366" },
  { name: "Canva", short: "Ca", color: "#00c4cc" },
];

export const milestones = [
  { mark: "No. 1", title: "First gig on Fiverr", text: "Started freelancing with logos and social posts — and a habit of over-delivering." },
  { mark: "1,331", title: "1,331 five-star reviews", text: "Repeat clients for menus, covers and brand kits became the heart of the work." },
  { mark: "VP", title: "Co-founded Techwitpro", text: "A global digital studio with offices in Bangladesh, the USA and France." },
  { mark: "2,320+", title: "2,320+ projects in 74 countries", text: "From the USA, Canada and the UK to the UAE and across Europe." },
  { mark: "★", title: "Fiverr Top Rated Seller", text: "“One of the highest milestones on Fiverr — and I’m incredibly grateful to reach it.”" },
];

export const process = [
  {
    title: "Brief & moodboard",
    text: "We start with a short call or message thread. I collect references, audience and must-haves, then send back a moodboard so we agree on a direction before anything is drawn.",
  },
  {
    title: "First concepts",
    text: "Two or three distinct routes, each presented in context — on a card, a cover, a screen — so you can judge them the way your customers will see them.",
  },
  {
    title: "Refine together",
    text: "We pick a route and polish it. Revisions are quick and specific, and I keep a change log so nothing gets lost between rounds.",
  },
  {
    title: "Deliver every file",
    text: "Print-ready PDFs, vectors, PNG/SVG sets, editable source files and a short usage guide — organised, named and ready for your printer or developer.",
  },
];

export const faqs = [
  {
    q: "How do we start a project?",
    a: "Message me on Fiverr with what you need — even a few lines is enough. I reply on average within an hour and will suggest the right package, or send a custom offer if your project doesn’t fit one.",
  },
  {
    q: "What does it cost?",
    a: "Packages on Fiverr start from $10 for smaller pieces like planner pages or simple covers. Hourly work is $20/hour. Full brand identities are quoted per project once I understand the scope.",
  },
  {
    q: "Which files will I receive?",
    a: "Whatever you need to actually use the design: vector AI/EPS/SVG, print-ready PDF with bleed, transparent PNGs, and the editable source — Figma, Illustrator, Photoshop, InDesign or Canva.",
  },
  {
    q: "Do you design websites and apps?",
    a: "Yes. I design SaaS websites, web apps and landing pages in Figma with proper components and auto-layout, so handing them to a developer is painless.",
  },
  {
    q: "Can you make a digital planner for Etsy?",
    a: "That’s one of my favourite things to make. Printable or hyperlinked digital planners for GoodNotes and Notability, with commercial-use rights available.",
  },
  {
    q: "Which languages can we talk in?",
    a: "English, plus Bangla. My Fiverr profile also lists German, Spanish and Hindi.",
  },
];
