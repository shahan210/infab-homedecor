import Pic1 from "../assests/Image/Pic_1.jpg";
import Pic2 from "../assests/Image/Pic_2.jpg";
import Pic3 from "../assests/Image/Pic_3.jpg";
import Pic4 from "../assests/Image/Pic_4.jpg";
import Pic5 from "../assests/Image/Pic_5.jpg";
import Pic6 from "../assests/Image/Pic_6.jpg";
import Pic7 from "../assests/Image/Pic_7.jpg";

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
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800", // Hero - keep dummy
    images: [
      Pic1,
      Pic2,
      Pic3,
      Pic4,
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
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800", // Hero - keep dummy
    images: [
      Pic5,
      Pic6,
      Pic7,
      Pic1,
    ],
    description: "Modern family home with elegant window treatments, contemporary furniture, and sophisticated decor.",
    details: "The Mansoor Residence exemplifies modern luxury living. This comprehensive project included the design and installation of premium curtains and blinds throughout the home, selection of contemporary sofas and seating arrangements for all living areas, premium mattresses for the bedrooms, and a carefully curated collection of decorative accessories. Each element was chosen to complement the modern architecture while ensuring maximum comfort and functionality for the family.",
    services: ["Premium Curtains & Blinds", "Contemporary Sofas", "Luxury Mattresses", "Decorative Accessories", "Complete Home Styling"],
    year: "2024",
    pdfPath: "/src/assests/Pdf/Mansoor_Residence.pdf",
  },
];