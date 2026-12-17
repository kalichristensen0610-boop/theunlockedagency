export const groups = [
  ["Name", "Business name", "Email", "Phone"],
  [
    "Industry",
    "Business location",
    "Current website",
    "Current marketing situation",
  ],
  ["Monthly ad budget", "Primary objectives", "Preferred involvement"],
];
export const options: Record<string, string[]> = {
  "Preferred involvement": [
    "Run it myself",
    "Train my team",
    "Build alongside you",
    "Outsource management",
    "Still deciding",
  ],
  "Monthly ad budget": [
    "Not spending yet",
    "Under $1,000",
    "$1,000–$3,000",
    "$3,001–$10,000",
    "Over $10,000",
    "Still deciding",
  ],
};
export function validate(k: string, s: string) {
  if (k === "Current website" && !s) return true;
  if (!s.trim() || s.length > 800) return false;
  if (k === "Email") return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
  if (k === "Phone")
    return (
      /^[+()\d.\s-]+$/.test(s) &&
      s.replace(/\D/g, "").length >= 10 &&
      s.replace(/\D/g, "").length <= 15
    );
  if (k === "Current website")
    return /^(https?:\/\/)?[\w.-]+\.[a-z]{2,}([/?#]\S*)?$/i.test(s);
  return !options[k] || options[k].includes(s);
}
