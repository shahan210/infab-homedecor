export interface Project {
  id: string;
  title: string;
  location: string;
  category: string;
  image: string;
  images: string[];
  description: string;
  details: string;
  services: string[];
  year: string;
}

export const projects: Project[] = [
  {
    id: "modern-penthouse",
    title: "Modern Penthouse Retreat",
    location: "Manhattan, New York",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
    ],
    description: "A sophisticated penthouse transformation featuring floor-to-ceiling sheer curtains and bespoke modular seating.",
    details: "Working closely with the client, we transformed this Manhattan penthouse into a serene urban sanctuary. The living space features custom sheer curtains that filter the city skyline views while maintaining privacy. We selected a cloud-like modular sofa in neutral tones that complements the minimalist architecture. Every accessory was carefully curated to enhance the sense of calm and luxury.",
    services: ["Custom Curtains", "Sofa Selection", "Accessory Styling"],
    year: "2024",
  },
  {
    id: "coastal-villa",
    title: "Coastal Villa Refresh",
    location: "Malibu, California",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800",
      "https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=800",
    ],
    description: "Bringing coastal elegance indoors with natural linen curtains and organic textures throughout.",
    details: "This beachfront villa called for a design that honors its stunning ocean views while creating comfortable, livable spaces. We installed flowing linen curtains that dance with the sea breeze and selected furniture in soft, sandy tones. The bedroom features our Natural Latex Mattress for the ultimate in sustainable luxury.",
    services: ["Linen Curtains", "Mattress Selection", "Full Styling"],
    year: "2024",
  },
  {
    id: "boutique-hotel",
    title: "Boutique Hotel Suites",
    location: "Charleston, South Carolina",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800",
    images: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800",
    ],
    description: "Outfitting 24 luxury suites with velvet drapes, premium mattresses, and curated accessories.",
    details: "A historic Charleston building transformed into a boutique hotel required window treatments and furnishings that honor the architecture while providing modern comfort. We supplied opulent velvet drapes in rich jewel tones, premium hybrid mattresses for each suite, and a collection of brass accessories throughout the common areas.",
    services: ["Velvet Curtains", "Commercial Mattresses", "Accessories"],
    year: "2023",
  },
  {
    id: "urban-loft",
    title: "Urban Industrial Loft",
    location: "Chicago, Illinois",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800",
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=800",
    ],
    description: "Softening industrial edges with luxurious textiles and a statement curved sofa.",
    details: "This converted warehouse presented the challenge of making a raw industrial space feel like home. We achieved this through strategic use of blackout curtains for the oversized windows, a sculptural curved sofa as the living room centerpiece, and thoughtfully placed lighting and accessories that add warmth to the exposed brick and steel.",
    services: ["Blackout Curtains", "Statement Sofa", "Lighting Design"],
    year: "2023",
  },
  {
    id: "executive-office",
    title: "Executive Office Suite",
    location: "Dallas, Texas",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800",
    ],
    description: "Creating an impressive yet functional executive environment with sophisticated window treatments.",
    details: "For this corner executive office, we installed motorized Roman blinds that provide glare control during video calls while maintaining the view of the Dallas skyline. The leather Chesterfield sofa in the meeting area adds gravitas, while carefully selected accessories reinforce the firm's brand identity.",
    services: ["Motorized Blinds", "Leather Sofa", "Office Accessories"],
    year: "2024",
  },
  {
    id: "family-home",
    title: "Modern Family Home",
    location: "Austin, Texas",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800",
    images: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800",
    ],
    description: "A family-friendly design featuring durable fabrics and kid-safe window treatments.",
    details: "This young family needed spaces that could withstand daily life while maintaining elegance. We selected performance fabric sectional sofas, cordless Roman blinds for child safety, and stain-resistant accessories. The master bedroom features our cooling mattress technology for Texas summers.",
    services: ["Child-Safe Blinds", "Performance Sofas", "Cooling Mattress"],
    year: "2023",
  },
];