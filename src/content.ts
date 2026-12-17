// All the words and links on the site live here, so edits don't need to touch the layout.

export const site = {
  name: "Niko Webber",
  url: "https://nikowebber.com",
  email: "niko@nikowebber.com",
  supportEmail: "support@nikowebber.com",
  tagline: "Smart homes and integrated systems",
  description:
    "Niko Webber sets up smart homes, UniFi networks, home theaters, websites and Google Workspace email for homes and small businesses, and shoots sports photo and video.",
};

export const links = {
  booking:
    "https://calendar.google.com/calendar/appointments/schedules/AcZssZ1WkZM7EIEhDu7WsoYPO13aHAIbvNC42YHleKM2GCU4Pg9HylQj6bk6ZBaeosO0AJauaZn7fA-b?gv=true",
  portfolio: "https://portfolio.nikowebber.com/",
  gallery: "https://gallery.nikowebber.com/",
  customerPortal: "https://billing.stripe.com/p/login/dR62cfdhjc1kaQ09AA",
  payByCard: "https://buy.stripe.com/28og2f3ZkcYa8sU8ww",
};

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Media", href: "#media" },
  { label: "Reviews", href: "#reviews" },
  { label: "Book", href: "#book" },
];

export const stats = [
  { value: "35+", label: "Completed installations" },
  { value: "48", label: "Systems available" },
  { value: "5.0 ★", label: "Client rating" },
];

export type IconName =
  | "globe"
  | "rack"
  | "theater"
  | "mail"
  | "workspace"
  | "dashboard"
  | "wifi"
  | "camera";

export const services: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "wifi",
    title: "Ubiquiti UniFi",
    body: "Network, Wi-Fi, UniFi Protect cameras and Access door control, installed and set up as one system.",
  },
  {
    icon: "rack",
    title: "Network racks",
    body: "Clean, labeled racks with patch panels, switches and power, built so the next person can find everything.",
  },
  {
    icon: "theater",
    title: "Home theater",
    body: "TVs, projectors, speakers and streaming gear, wired and tuned for the room.",
  },
  {
    icon: "globe",
    title: "Websites",
    body: "Fast single-page and full-service sites with online booking and Stripe payments.",
  },
  {
    icon: "workspace",
    title: "Google Workspace and email",
    body: "Business email on your own domain, shared calendars and Drive, moved over without losing anything.",
  },
  {
    icon: "dashboard",
    title: "Dashboards",
    body: "Custom portals and dashboards that put bookings, jobs and payments in one place.",
  },
];

export const projects = [
  {
    name: "Quickwash",
    url: "https://quickwashct.com",
    place: "Greenwich, CT",
    blurb: "Quickwash is a local mobile detailing and vehicle washing business in Greenwich, CT, run by me.",
    logo: "/brand/quickwash.png",
    accent: "#3a87de",
    items: ["Full-service website design", "Stripe POS setup", "Online booking portal", "Single-page portfolio-style site"],
  },
  {
    name: "Vanguard Automotive Design",
    url: "https://vanguardautodesign.com",
    place: "Orangeburg, NY",
    blurb: "Vanguard Automotive Design is a premium car customization shop in Orangeburg, NY.",
    logo: null,
    accent: "#c9a96a",
    items: ["Website design", "Google Workspace email", "Ubiquiti UniFi, Protect and Access Control", "3D virtual tour"],
  },
];

export const recentEvents = [
  "King varsity football media day",
  "High Rise Basketball",
  "High Rise Jr. Risers",
  "Lloyd private basketball photography",
  "Kids In Crisis Gala",
];

export const reviews = [
  {
    quote:
      "Thank you to the team here at Meltz and Webber designs for rapidly producing my animated server logo. I was shown care and welcomed instantly by the team. Would highly suggest getting work done by these!",
    name: "Harley D.",
    role: "Private client",
  },
  {
    quote: "Niko does some great work, I can HIGHLY recommend him.",
    name: "Henry F.",
    role: "FiveM server owner",
  },
];
