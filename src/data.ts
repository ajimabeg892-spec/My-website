/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PortfolioItem, ServiceTier, Testimonial } from "./types";

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "port-1",
    title: "The Golden Hour Muse",
    category: "Portraits",
    client: "Charlotte Westwood",
    year: "2025",
    imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800",
    description: "Fine art studio portrait capturing warm directional chiaroscuro lighting.",
    details: ["Broncolor Lighting", "Phase One 150MP", "Hand-painted Canvas Backdrop"]
  },
  {
    id: "port-2",
    title: "Château d'Or Vows",
    category: "Weddings",
    client: "Eleanor & Sterling",
    year: "2026",
    imageUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800",
    description: "A breathtaking French estate ceremony captured during the sweet twilight glowing peak.",
    details: ["Dual Leica SL2 Setup", "Natural Light Focus", "Cinematic Color Grade"]
  },
  {
    id: "port-3",
    title: "Vogue Editorial Concept",
    category: "Portraits",
    client: "Julian Valerius",
    year: "2025",
    imageUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800",
    description: "High-contrast monochrome character portrait showcasing depth, shape, and luxury fashion silhouette.",
    details: ["Profoto Softboxes", "Hasselblad H6D", "Editorial Retouching"]
  },
  {
    id: "port-4",
    title: "Executive Sovereign",
    category: "Headshots",
    client: "Aurelia Thorne",
    year: "2026",
    imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800",
    description: "An elegant, authoritative headshot for a leading venture capital managing partner.",
    details: ["Global Corporate Setup", "High-Key Natural Reflector", "Dynamic Skin Polishing"]
  },
  {
    id: "port-5",
    title: "Aura Luxury Chronometer",
    category: "Commercials",
    client: "Chronos & Co.",
    year: "2025",
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800",
    description: "Still-life commercial banner for an elite swiss handcrafted wrist timepiece.",
    details: ["Macro 120mm Lens", "Dual Polarized Backlighting", "Precision Dust Cleanup"]
  },
  {
    id: "port-6",
    title: "The Amber Gala Toast",
    category: "Events",
    client: "Vanderbilt Foundations",
    year: "2026",
    imageUrl: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800",
    description: "Candid snaps of high-end gala tables surrounded by warm ambient golden chandeliers.",
    details: ["Leica Noctilux 50mm", "Low-Light Noise Optimization", "Real-Time Digital Hub"]
  },
  {
    id: "port-7",
    title: "Laureate Golden Cap Toss",
    category: "Graduation",
    client: "Kingsley Laureate Club",
    year: "2025",
    imageUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800",
    description: "A joyful celebration of high honors graduates set against a glowing classical colonnade.",
    details: ["Ultra-wide Prime Lens", "1/2000s High Speed Sync", "Golden Color Grading"]
  },
  {
    id: "port-8",
    title: "Aureate Honor Portrait",
    category: "Graduation",
    client: "Marcus Henderson II",
    year: "2026",
    imageUrl: "https://images.unsplash.com/photo-1627556704302-624286467c65?auto=format&fit=crop&q=80&w=800",
    description: "Sophisticated graduate framing with hand-woven silk sash and custom golden honor cords.",
    details: ["Medium Format Hasselblad", "Rim-lit Portrait Styling", "Luxury Print Ready"]
  },
  {
    id: "port-9",
    title: "Velvet Spirit Fragrance",
    category: "Commercials",
    client: "L'Aura Cosmetics",
    year: "2026",
    imageUrl: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&q=80&w=800",
    description: "A dark commercial scene featuring an organic amber perfume bottle encapsulated in textured gold-leaf dust.",
    details: ["Creative Product Rigging", "Water Ripple Canvas", "Composite High-Dynamic Finish"]
  }
];

export const SERVICE_TIERS: ServiceTier[] = [
  {
    id: "svc-weddings",
    title: "Royal Cinematic Nuptials",
    category: "Weddings & Elopements",
    priceStarts: "$3,499",
    description: "Vows, glances, and grandeur captured through a master lens. Fully customized signature color palette.",
    duration: "Full-day (10 Hours)",
    deliverables: [
      "2 Principal Luxury Photographers",
      "500+ Fully Curated Hand-Retouched Images",
      "Cinematic Wedding Proof Lookbook (Hardcover)",
      "High Resolution Private Cloud Vault Access",
      "Complimentary Pre-Wedding Engagement Session"
    ],
    iconName: "HeartHandshake"
  },
  {
    id: "svc-portraits",
    title: "Fine-Art Signature Portraits",
    category: "Portraits & Editorial",
    priceStarts: "$899",
    description: "Experience portraiture like high-fashion. Ideal for art lovers, fashion models, and keepsake frames.",
    duration: "3 Hours Studio Session",
    deliverables: [
      "Pre-Shoot Creative Strategy Session",
      "3 Sophisticated Outfit/Backdrop Shifts",
      "30 High-End Signature Hand-Polished Images",
      "Gold-Foil Canvas Print of Best Shot (16x20)",
      "Vogue Editorial Lighting Setup"
    ],
    iconName: "Camera"
  },
  {
    id: "svc-headshots",
    title: "Elite Executive Headshots",
    category: "Corporate & Personal Brand",
    priceStarts: "$499",
    description: "Establish supreme trust and expertise. Tailored skin and posture polish for premium boardrooms.",
    duration: "1 Hour Studio Session",
    deliverables: [
      "In-House Pose & Wardrobe Direction",
      "2 Background Layout Setup Choices",
      "10 Ultra-High Resolution Profile Renders",
      "LinkedIn & Editorial Ready Formats",
      "Fast 48-Hour Signature Rush Delivery"
    ],
    iconName: "Briefcase"
  },
  {
    id: "svc-commercial",
    title: "Couture Product & Commercial",
    category: "Commercials & Brands",
    priceStarts: "$1,899",
    description: "Capture the sensory details of your masterpieces. Watches, cosmetics, premium spirits, and gourmet.",
    duration: "Custom Project Base",
    deliverables: [
      "Pre-Production Moodboard Discovery",
      "Infinite Macro details & Composite setups",
      "Global License for Web & Print Branding",
      "RAW & Pristine Retouched Outputs",
      "Studio Still Lighting Setup with Gold Glimmer"
    ],
    iconName: "Sparkles"
  },
  {
    id: "svc-events",
    title: "Gala & Corporate Event Coverage",
    category: "Events & Festivals",
    priceStarts: "$1,299",
    description: "Dignitary parties, elite celebrations, and high-fashion corporate launches documented flawlessly.",
    duration: "4 Hours Coverage",
    deliverables: [
      "2 Premium Roaming Photographers",
      "Same-Day Digital Summary Highlight Release",
      "250+ High Dynamic Atmosphere Captures",
      "Candid & Structured Group Formats",
      "Professional Low-Light Lens Hardware"
    ],
    iconName: "CalendarRange"
  },
  {
    id: "svc-videography",
    title: "4K Cinematic Brand Shortstory",
    category: "Videography & Motion",
    priceStarts: "$2,499",
    description: "Elite 4K documentary style videography with pristine gold-bokeh focus for brands and couples.",
    duration: "6 Hours Coverage",
    deliverables: [
      "1 Principal Cinema Steadicam Operator",
      "3-Minute Signature Cinematic Highlight Reel",
      "Studio Grade Audio Mastering & Drone Captures",
      "Social Media Teaser Short cut (9:16)",
      "Exclusive Golden Color Grading Profile"
    ],
    iconName: "Film"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    name: "Genevieve Dubois",
    role: "Founding Editor, L'Éclat Magazine",
    quote: "The Golden Studio captures more than just shapes—they capture the atmospheric mood. Our portrait collection became an instant work of high art that we will cherish forever.",
    rating: 5,
    imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: "test-2",
    name: "Arthur Pendelton",
    role: "VP of Brands, Chronotech Swiss",
    quote: "Our boutique luxury timepieces needed pristine macro detail that looked organic, elegant, and insanely clean. The commercial shots we received instantly amplified our pre-orders by 130%.",
    rating: 5,
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: "test-3",
    name: "Isabella & Christian",
    role: "Bridal Couple",
    quote: "Every photo feels cinematic. Looking through our wedding lookbook felt like watching an elite indie film. They were polite, professional, and had an incredible eye for the warm twilight glow.",
    rating: 5,
    imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
  }
];

export const STATS = [
  { value: 500, label: "Projects Delivered", suffix: "+" },
  { value: 200, label: "Happy Clients", suffix: "+" },
  { value: 5, label: "Years Experience", suffix: "+" },
  { value: 98, label: "Satisfaction Rate", suffix: "%" }
];
