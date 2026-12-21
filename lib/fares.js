// One-way fares, toll included. Both directions use the same fare.
export const PLACES = ["Gadhinglaj", "Kolhapur", "Belgaum", "Pune", "Mumbai", "Goa"];
const F = {
  "Gadhinglaj|Kolhapur": { d: 3000, e: 3500 },
  "Gadhinglaj|Pune": { d: 5500 },
  "Gadhinglaj|Mumbai": { d: 9000 },
  "Kolhapur|Pune": { d: 3500 },
  "Kolhapur|Mumbai": { d: 6500 },
  "Goa|Kolhapur": { d: "₹5,000–₹5,500" },
  "Belgaum|Kolhapur": { d: "₹3,000–₹3,500" },
  "Belgaum|Goa": { d: "₹4,000–₹4,500" },
  "Mumbai|Pune": { d: 2800 },
};
const fmt = (v) => (typeof v === "number" ? `₹${v.toLocaleString("en-IN")}` : v);
export function estimate(a, b, car) {
  if (!a || !b || a === b) return null;
  const k = [a, b].sort().join("|");
  const v = (F[k] || {})[car === "Ertiga" ? "e" : "d"];
  return v ? fmt(v) : null;
}
