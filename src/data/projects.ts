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
  pdfPath?: string; // Optional PDF path for project details
}

export const projects: Project[] = [
  {
    id: "haneem-residence",
    title: "Haneem Residence",
    location: "Dubai, UAE",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
      "https://images.unsplash.com/photo-1615529328331-f8917597711f?w=800",
    ],
    description: "A luxurious residence featuring custom curtains, designer furniture, and premium home accessories.",
    details: "The Haneem Residence project showcases our expertise in creating sophisticated living spaces. Working closely with the homeowners, we designed and installed custom curtains throughout the residence, selected premium furniture pieces including elegant sofas and comfortable mattresses, and curated a collection of tasteful accessories that bring warmth and personality to every room. The result is a harmonious blend of luxury, comfort, and timeless style.",
    services: ["Custom Curtains", "Designer Sofas", "Premium Mattresses", "Home Accessories", "Interior Styling"],
    year: "2024",
    pdfPath: "/src/assests/Pdf/Haneem_Residence.pdf",
  },
  {
    id: "mansoor-residence",
    title: "Mansoor Residence",
    location: "Abu Dhabi, UAE",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800",
      "https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=800",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800",
    ],
    description: "Modern family home with elegant window treatments, contemporary furniture, and sophisticated decor.",
    details: "The Mansoor Residence exemplifies modern luxury living. This comprehensive project included the design and installation of premium curtains and blinds throughout the home, selection of contemporary sofas and seating arrangements for all living areas, premium mattresses for the bedrooms, and a carefully curated collection of decorative accessories. Each element was chosen to complement the modern architecture while ensuring maximum comfort and functionality for the family.",
    services: ["Premium Curtains & Blinds", "Contemporary Sofas", "Luxury Mattresses", "Decorative Accessories", "Complete Home Styling"],
    year: "2024",
    pdfPath: "/src/assests/Pdf/Mansoor_Residence.pdf",
  },
];