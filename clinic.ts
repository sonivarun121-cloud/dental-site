export const CLINIC = {
  name: "Little Angels Kid's Dental Care",
  shortName: "Little Angels",
  tagline: "Pediatric & Family Dental Clinic in Bharuch",
  doctor: "Dr. Yash Lalwani",
  doctorTitle: "BDS, MDS — Pediatric & Preventive Dentistry",
  phone: "+919924056983",
  phoneDisplay: "+91 99240 56983",
  whatsapp: "919924056983",
  email: "littleangelskidsdental@gmail.com",
  address: {
    street: "Parle Point A, Shravan Chowkdi, 201-202, Link Rd",
    landmark: "Opposite Ganesh Township",
    city: "Bharuch",
    state: "Gujarat",
    postal: "392001",
    country: "IN",
  },
  hours: [
    { d: "Mon – Sat", t: "10:00 AM – 2:00 PM, 4:00 PM – 9:00 PM" },
    { d: "Sunday", t: "By appointment" },
  ],
  rating: { value: 5.0, count: 6 },
  geo: { lat: 21.7051, lng: 72.9959 },
  social: {
    google: "https://www.google.com/search?q=Little+Angels+Kids+Dental+Care+Bharuch",
    instagram: "https://instagram.com/",
  },
  baseUrl: "https://littleangelsdental.com",
};

export const waUrl = (msg = "Hi! I'd like to book an appointment at Little Angels Kid's Dental Care.") =>
  `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(msg)}`;
