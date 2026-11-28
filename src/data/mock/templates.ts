import type { MagazineTemplate } from "@/types/catalog";

// PLACEHOLDER templates. Swap palettes/layouts for the client's real designs,
// or replace the renderer with preview images once those exist.
export const templates: MagazineTemplate[] = [
  { id: "t_sunday", name: "Sunday edition", mood: "Calm, lots of white space", masthead: "Sunday", layout: "framed", palette: { bg: "#F7F4EF", ink: "#1B1F3B", accent: "#2F45D8" }, photoSeed: "sunday" },
  { id: "t_golden", name: "Golden hour", mood: "Warm, full-page photos", masthead: "Golden", layout: "fullbleed", palette: { bg: "#2A1A0F", ink: "#FFF6E0", accent: "#FFB347" }, photoSeed: "golden" },
  { id: "t_firstdate", name: "First date", mood: "Romantic, soft pink", masthead: "Us.", layout: "split", palette: { bg: "#FFDCE8", ink: "#5B1235", accent: "#FF6FA8" }, photoSeed: "firstdate" },
  { id: "t_bff", name: "Best friends club", mood: "Loud, collage pages", masthead: "BFF", layout: "grid", palette: { bg: "#FFE66B", ink: "#1B1F3B", accent: "#FF6FA8" }, photoSeed: "bff" },
  { id: "t_monsoon", name: "Monsoon", mood: "Moody greens and greys", masthead: "Monsoon", layout: "stripe", palette: { bg: "#21403A", ink: "#E8F1EC", accent: "#9BD3B5" }, photoSeed: "monsoon" },
  { id: "t_birthday", name: "Birthday issue", mood: "Bright, big numbers", masthead: "Twenty", layout: "fullbleed", palette: { bg: "#2F45D8", ink: "#FFFFFF", accent: "#FF6FA8" }, photoSeed: "birthday" },
  { id: "t_latenight", name: "Late night", mood: "Dark, cinematic", masthead: "After 2", layout: "framed", palette: { bg: "#14152B", ink: "#F4F5FA", accent: "#B7A6FF" }, photoSeed: "latenight" },
  { id: "t_roadtrip", name: "Road trip", mood: "Postcards and maps", masthead: "Miles", layout: "split", palette: { bg: "#E9EEF9", ink: "#1B1F3B", accent: "#E8553D" }, photoSeed: "roadtrip" },
  { id: "t_anniversary", name: "Anniversary", mood: "Classic, gold details", masthead: "Ours", layout: "stripe", palette: { bg: "#FFFFFF", ink: "#2B2116", accent: "#B38A3E" }, photoSeed: "anniversary" },
  { id: "t_littlethings", name: "Little things", mood: "Small photos, long notes", masthead: "Little", layout: "grid", palette: { bg: "#F4F5FA", ink: "#2F45D8", accent: "#2F45D8" }, photoSeed: "little" },
  { id: "t_softfocus", name: "Soft focus", mood: "Pastel and airy", masthead: "Soft", layout: "fullbleed", palette: { bg: "#D9E4FF", ink: "#FFFFFF", accent: "#FFDCE8" }, photoSeed: "softfocus" },
  { id: "t_hometown", name: "Hometown", mood: "Family album feel", masthead: "Home", layout: "framed", palette: { bg: "#FFF1D6", ink: "#4A2B12", accent: "#C2410C" }, photoSeed: "hometown" },
  { id: "t_forever", name: "Forever ours", mood: "Wedding and engagement", masthead: "Forever", layout: "split", palette: { bg: "#FFFFFF", ink: "#1B1F3B", accent: "#9B7BC9" }, photoSeed: "forever" },
  { id: "t_yearbook", name: "Yearbook", mood: "Graduation and farewells", masthead: "Class of", layout: "stripe", palette: { bg: "#FF6FA8", ink: "#FFFFFF", accent: "#1B1F3B" }, photoSeed: "yearbook" },
];
