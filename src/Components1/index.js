import Billing from "./Billing";
import Business from "./Business";
import CardDeal from "./CardDeal";
import CardStarted from "./CardStarted";
import Clients from "./Clients";
import CTA from "./CTA";
import FeedBackCard from "./FeedBackCard";
import Footer from "./Footer";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import Features from "./Features";

// import Navbar1 from "../Components/Navbar1";

export {
  Billing,
  Business,
  CardDeal,
  CardStarted,
  Clients,
  CTA,
  FeedBackCard,
  Footer,
  Navbar,
  HeroSection,
  Features,

  // Navbar1,
};

export const navigation_constants = [
  { id: 1, key: "home", label: "Home" },
  { id: 2, key: "about", label: "About" },
  { id: 3, key: "contact", label: "Contact" },
  { id: 4, key: "profile", label: "Profile" },
  { id: 5, key: "settings", label: "Settings" },
];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Us" },
  { id: "features", label: "Features" },
  { id: "solution", label: "Solution" },
];

export const feature_constants = [
  { id: 1, key: "dark_mode", label: "Dark Mode" },
  { id: 2, key: "new_dashboard", label: "New Dashboard" },
  { id: 3, key: "offline_mode", label: "Offline Mode" },
  { id: 4, key: "multi_language", label: "Multi-Language" },
  { id: 5, key: "voice_assistant", label: "Voice Assistant" },
];

// content.js
// export const heroContent = {
//   badge: {
//     text: "20% DISCOUNT FOR 1 MONTH ACCOUNT",
//   },
//   heading: ["The Next", "Generation", "Payment Method."],
//   button: {
//     text: "Get Started",
//   },
//   description:
//     "Our team of experts uses a methodology to identify the credit cards most likely to fit your needs. We examine annual percentage rates, annual fees.",

//   // 👇 new single image instead of cards
// };
