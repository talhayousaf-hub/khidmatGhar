export const theme = {
  primary: "#1D4ED8",
  primaryDark: "#1E40AF",
  primaryLight: "#3B82F6",
  primaryGlow: "#DBEAFE",
  bg: "#EFF6FF",
  bgWhite: "#FFFFFF",
  dark: "#1E3A8A",
  text: "#1E3A8A",
  textMuted: "#6B7280",
  textLight: "#94A3B8",
  surface: "#F8FAFF",
  card: "#FFFFFF",
  border: "#DBEAFE",
  borderMid: "#BFDBFE",
  accent: "#06B6D4",
  accentGreen: "#10B981",
  star: "#F59E0B",
  danger: "#EF4444",
};
export const CATEGORIES = [
  { id: 1, icon: "🔧", label: "Plumber", count: 142 },
  { id: 2, icon: "⚡", label: "Electrician", count: 98 },
  { id: 3, icon: "❄️", label: "AC Mechanic", count: 76 },
  { id: 4, icon: "🪟", label: "Carpenter", count: 63 },
  { id: 5, icon: "🎨", label: "Painter", count: 55 },
  { id: 6, icon: "🧹", label: "Cleaning", count: 88 },
  { id: 7, icon: "📦", label: "Movers", count: 34 },
  { id: 8, icon: "🔒", label: "Locksmith", count: 29 },
];
export const PROVIDERS = [
  { id: 1, name: "Ustad Tariq", category: "Plumber", area: "Gulberg, Lahore", rating: 4.9, reviews: 134, price: "Rs. 500/hr", verified: true, available: true, avatar: "UT", color: "#1D4ED8", skills: ["Water Fitting", "Leak Repair", "Drainage"], jobs: 320, experience: "8 yrs" },
  { id: 2, name: "Ali Electricals", category: "Electrician", area: "DHA Phase 5", rating: 4.7, reviews: 89, price: "Rs. 700/hr", verified: true, available: false, avatar: "AE", color: "#0369A1", skills: ["Wiring", "Inverter", "Solar Panel"], jobs: 210, experience: "5 yrs" },
  { id: 3, name: "Cool Air Experts", category: "AC Mechanic", area: "Model Town", rating: 4.8, reviews: 201, price: "Rs. 1200/visit", verified: true, available: true, avatar: "CA", color: "#06B6D4", skills: ["AC Repair", "Gas Refill", "Installation"], jobs: 456, experience: "10 yrs" },
  { id: 4, name: "Master Akram", category: "Carpenter", area: "Johar Town", rating: 4.5, reviews: 67, price: "Rs. 800/hr", verified: false, available: true, avatar: "MA", color: "#7C3AED", skills: ["Furniture", "Door Fitting", "Cabinets"], jobs: 145, experience: "12 yrs" },
];
export const BOOKINGS = [
  { id: 1, provider: "Ustad Tariq", service: "Plumber", date: "12 May 2026", time: "10:00 AM", status: "confirmed", price: "Rs. 1,500" },
  { id: 2, provider: "Cool Air Experts", service: "AC Repair", date: "8 May 2026", time: "2:00 PM", status: "completed", price: "Rs. 1,200" },
  { id: 3, provider: "Ali Electricals", service: "Wiring Fix", date: "3 May 2026", time: "11:00 AM", status: "completed", price: "Rs. 2,100" },
];
