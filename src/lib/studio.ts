export const STUDIO = {
  name: "Ravi Danole Photography",
  tagline: "Wedding & Cinematic Photography · Belagavi",
  phone: "+91 70903 10648",
  phoneHref: "tel:+917090310648",
  whatsappNumber: "917090310648",
  email: "ravidanole@gmail.com",
  address: "Ugar Khurd, Tq. Kagwad, Dist. Belagavi, Karnataka 591316",
  hours: "Mon – Sun · 9:00 AM – 9:00 PM",
  instagram: "https://instagram.com",
  youtube: "https://youtube.com",
  facebook: "https://facebook.com",
  mapsEmbed:
    "https://www.google.com/maps?q=Ugar+Khurd,Kagwad,Belagavi,Karnataka+591316&output=embed",
};

export function waLink(message: string) {
  return `https://wa.me/${STUDIO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const TRUST = [
  { value: "4.9★", label: "Google Rating" },
  { value: "500+", label: "Happy Couples" },
  { value: "1000+", label: "Events Covered" },
  { value: "10+", label: "Years Experience" },
  { value: "50+", label: "Awards & Features" },
  { value: "98%", label: "Client Satisfaction" },
];

export const CITIES = [
  "Bangalore",
  "Mysore",
  "Mangalore",
  "Udupi",
  "Coorg",
  "Goa",
  "Hyderabad",
  "Chennai",
  "Mumbai",
];

export const PACKAGES = [
  {
    name: "Silver",
    price: "₹20,000",
    note: "Single day · 1 photographer",
    includes: [
      "1 photographer, 8 hours",
      "300+ edited photos",
      "Online gallery",
      "Delivery in 15 days",
    ],
  },
  {
    name: "Gold",
    price: "₹35,000",
    note: "Single day · Photo + Video",
    includes: [
      "2 photographers + 1 cinematographer",
      "600+ edited photos",
      "3–5 min cinematic highlight film",
      "30-sheet premium album",
      "Delivery in 21 days",
    ],
    featured: true,
  },
  {
    name: "Platinum",
    price: "₹60,000",
    note: "Two days · Full team",
    includes: [
      "Full crew, 2 event days",
      "Drone coverage included",
      "1000+ edited photos",
      "4K cinematic film + teaser reel",
      "40-sheet luxury album + parents' copies",
      "Same-day highlight on request",
    ],
  },
  {
    name: "Luxury",
    price: "Custom Quote",
    note: "Destination & multi-day",
    includes: [
      "Unlimited days & locations",
      "Dedicated creative director",
      "Drone + gimbal + candid teams",
      "Pre-wedding shoot included",
      "Handcrafted heritage album box",
      "Travel & stay coordinated by us",
    ],
  },
];

export const SERVICES = [
  { name: "Wedding Photography", price: "₹35,000", duration: "Full day", deliverables: "600+ photos, album, online gallery", desc: "Candid and traditional coverage of every ritual, from muhurtham to vidaai." },
  { name: "Pre Wedding Photography", price: "₹20,000", duration: "1 day", deliverables: "80 edited photos + reel", desc: "Story-led outdoor shoots in Coorg, Goa, Hampi or a Bangalore rooftop." },
  { name: "Engagement Photography", price: "₹18,000", duration: "6 hours", deliverables: "250+ photos", desc: "Ring ceremony coverage with family portraits and stage moments." },
  { name: "Haldi & Mehendi", price: "₹15,000", duration: "5 hours", deliverables: "200+ photos", desc: "Bright, joyful documentary coverage of the most emotional mornings." },
  { name: "Reception", price: "₹20,000", duration: "6 hours", deliverables: "300+ photos + reel", desc: "Stage lighting, family portraits and a same-night teaser." },
  { name: "Birthday Events", price: "₹12,000", duration: "4 hours", deliverables: "150+ photos", desc: "First birthdays, milestone parties and cake-smash setups." },
  { name: "Baby Photography", price: "₹10,000", duration: "3 hours", deliverables: "40 retouched photos", desc: "Newborn, naming ceremony and studio family portraits." },
  { name: "Maternity Photography", price: "₹12,000", duration: "3 hours", deliverables: "40 retouched photos", desc: "Elegant saree and gown maternity portraits in studio or outdoors." },
  { name: "Commercial Photography", price: "₹25,000 / day", duration: "Per day", deliverables: "Licensed edited files", desc: "Brand campaigns, hotels, interiors and lifestyle shoots." },
  { name: "Product Photography", price: "₹15,000 / day", duration: "Per day", deliverables: "50 catalogue-ready images", desc: "Jewellery, apparel and e-commerce catalogue photography." },
  { name: "Corporate Events", price: "₹18,000", duration: "8 hours", deliverables: "300+ photos + AV", desc: "Conferences, launches and award nights across Bengaluru." },
  { name: "Drone Photography", price: "₹15,000", duration: "Add-on", deliverables: "4K aerials + stills", desc: "Licensed drone pilots for venue reveals and baraat aerials." },
  { name: "Cinematic Wedding Films", price: "₹35,000", duration: "Per event", deliverables: "4K film + teaser + reels", desc: "Story-edited 4K films with sync sound and colour grading." },
];

export const REVIEWS = [
  { name: "Ananya & Karthik", city: "Bangalore", event: "Wedding", stars: 5, text: "They covered our three-day wedding at Taj Yeshwantpur like family. The candid frames of my mother during the muhurtham made us cry. Album quality is outstanding." },
  { name: "Sneha & Rohit", city: "Coorg", event: "Pre Wedding", stars: 5, text: "Our Coorg pre-wedding shoot looked like a film. They planned the locations, timings and even the outfits. Reel crossed 200k views!" },
  { name: "Divya Shetty", city: "Mangalore", event: "Maternity", stars: 5, text: "Very comfortable and respectful team. The studio maternity portraits in a gold saree are now framed in our hall." },
  { name: "Prakash & Meghana", city: "Mysore", event: "Reception", stars: 5, text: "Same-day highlight video played at the reception itself — guests were stunned. Worth every rupee." },
  { name: "Aishwarya & Nikhil", city: "Goa", event: "Destination Wedding", stars: 5, text: "Handled travel, drone permissions and two days of events without a single miss. Delivered in 18 days as promised." },
  { name: "Ramesh Iyer", city: "Chennai", event: "Corporate", stars: 5, text: "Professional crew for our annual conference. Photos were shared with us on the same evening for press." },
];

export const WHY_US = [
  { t: "Drone Coverage", d: "Licensed pilots, 4K aerials of your venue and baraat." },
  { t: "Same Day Highlights", d: "A cut ready to play at the reception the same night." },
  { t: "Premium Albums", d: "Handcrafted lay-flat albums with archival printing." },
  { t: "4K Cinematic Films", d: "Sync sound, colour grading and story-led editing." },
  { t: "Experienced Team", d: "10+ years, 1000+ events across South India." },
  { t: "Fast Delivery", d: "Teasers in 48 hours, full gallery in 15–21 days." },
  { t: "Creative Editing", d: "Consistent, natural skin tones — no heavy filters." },
  { t: "Personalized Storytelling", d: "We meet your family and plan every ritual in advance." },
];

export const BOOKING_STEPS = [
  { n: "01", t: "Call / WhatsApp", d: "Share your dates and city. We reply within an hour." },
  { n: "02", t: "Consultation", d: "Studio or video meet to plan rituals, team and style." },
  { n: "03", t: "Confirm Booking", d: "30% advance blocks your date. Simple written contract." },
  { n: "04", t: "Event Coverage", d: "Our crew arrives early and works with your planner." },
  { n: "05", t: "Editing", d: "Teaser in 48 hours, curated gallery for your selection." },
  { n: "06", t: "Album Delivery", d: "Premium album, 4K films and lifetime cloud backup." },
];
