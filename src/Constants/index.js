import Navbar from "./Navbar";
import Billing from "./Billing";
import CardDeal from "./CardDeal";
import Business from "./Business";
import Clients from "./Clients";
import CTA from "./CTA";
import Stats from "./Stats";
import Footer from "./Footer";
import Testimonials from "./Testimonials";
import Hero from "./Hero";

export {
  Navbar,
  Billing,
  CardDeal,
  Business,
  Clients,
  CTA,
  Stats,
  Footer,
  Testimonials,
  Hero,
};

export const navigation_constants = [
  { id: "nav-1", key: "home", label: "Home" },
  { id: "nav-2", key: "about", label: "About" },
  { id: "nav-3", key: "contact", label: "Contact" },
  { id: "nav-4", key: "profile", label: "Profile" },
  { id: "nav-5", key: "settings", label: "Settings" },
];

export const feature_constants = [
  { id: "feature-1", key: "dark_mode", label: "Dark Mode" },
  { id: "feature-2", key: "new_dashboard", label: "New Dashboard" },
  { id: "feature-3", key: "offline_mode", label: "Offline Mode" },
  { id: "feature-4", key: "multi_language", label: "Multi-Language" },
  { id: "feature-5", key: "voice_assistant", label: "Voice Assistant" },
];

export const feedback_constants = [
  {
    id: "feedback-type-1",
    type: "bug",
    status: ["new", "in_progress", "resolved"],
  },
  {
    id: "feedback-type-2",
    type: "feature_request",
    status: ["new", "in_progress", "resolved"],
  },
  {
    id: "feedback-type-3",
    type: "general",
    status: ["new", "in_progress", "resolved"],
  },
];

export const user_roles = [
  { id: "role-1", key: "admin", label: "Administrator" },
  { id: "role-2", key: "editor", label: "Editor" },
  { id: "role-3", key: "viewer", label: "Viewer" },
  { id: "role-4", key: "guest", label: "Guest" },
];

export const app_settings = [
  { id: "setting-1", key: "theme", label: "Theme", default: "light" },
  { id: "setting-2", key: "language", label: "Language", default: "en" },
  {
    id: "setting-3",
    key: "notifications_enabled",
    label: "Notifications Enabled",
    default: true,
  },
  {
    id: "setting-4",
    key: "auto_save_interval",
    label: "Auto Save Interval",
    default: 5,
  },
];
