import imgPediatric from "@/assets/services/pediatric-dentistry.webp";
import imgLaughingGas from "@/assets/services/laughing-gas-sedation.webp";
import imgPreventive from "@/assets/services/preventive-care-fluoride.webp";
import imgFillings from "@/assets/services/tooth-coloured-fillings.webp";
import imgRootCanal from "@/assets/services/root-canal-pulpectomy.webp";
import imgBraces from "@/assets/services/braces-orthodontics.webp";
import imgFamily from "@/assets/services/family-dentistry.webp";

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  image: string;
  thumb: string;
  metaTitle: string;
  metaDescription: string;
  benefits: string[];
  process: { step: string; detail: string }[];
  faqs: { q: string; a: string }[];
  ageGroup?: string;
  duration?: string;
  keywords?: string[];
  careTips?: { title: string; tip: string }[];
  warningSigns?: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "pediatric-dentistry",
    title: "Pediatric Dentistry",
    short: "Gentle, child-first dental care from the very first tooth.",
    description:
      "Specialised dental care for infants, children and teenagers in a calm, child-friendly environment. From the first tooth check at age 1 to teen braces consultation, we make every visit feel safe and fun.",
    image: imgPediatric,
    thumb: imgPediatric,
    metaTitle: "Pediatric Dentist in Bharuch | Kids Dental Care — Little Angels",
    metaDescription:
      "Best pediatric dentist in Bharuch. Gentle, painless dental care for kids by Dr. Yash Lalwani at Little Angels Kid's Dental Care. Book today.",
    ageGroup: "0 – 16 years",
    duration: "30 – 45 minutes",
    keywords: ["pediatric dentist Bharuch", "kids dentist", "child dental care", "baby dentist Bharuch"],
    careTips: [
      { title: "Brush twice a day", tip: "Use a rice-grain of fluoride toothpaste under age 3, pea-size after." },
      { title: "Lift the lip weekly", tip: "Check front teeth for white or brown spots — earliest sign of decay." },
      { title: "First visit by age 1", tip: "Earlier visits prevent 90% of childhood cavities." },
      { title: "No bottle in bed", tip: "Milk pooling on teeth at night causes severe nursing caries." },
    ],
    warningSigns: ["White or brown spots on teeth", "Bleeding gums while brushing", "Complaints of tooth pain", "Bad breath that won't go away"],
    benefits: [
      "Specialist pediatric dentist (MDS-trained)",
      "Calm, kid-friendly clinic with play zone",
      "Tell-Show-Do technique — zero fear",
      "Behaviour guidance for anxious children",
    ],
    process: [
      { step: "Warm welcome", detail: "We meet your child, show them the chair, and let them touch the tools." },
      { step: "Gentle examination", detail: "A relaxed check-up using mirrors and counting teeth like a game." },
      { step: "Personalised plan", detail: "We explain everything to parents and only proceed with consent." },
    ],
    faqs: [
      { q: "From what age should my child see a dentist?", a: "From the eruption of the first tooth or by age 1, whichever comes first." },
      { q: "Will the visit hurt?", a: "No. Most first visits are just a friendly check-up — no needles, no drills." },
    ],
  },
  {
    slug: "laughing-gas-sedation",
    title: "Laughing Gas Sedation",
    short: "Anxiety-free dentistry with safe nitrous oxide sedation.",
    description:
      "Nitrous oxide (laughing gas) is the world's safest, most studied dental sedation. Your child stays awake and responsive while feeling calm and giggly. Perfect for anxious kids or longer treatments.",
    image: imgLaughingGas,
    thumb: imgLaughingGas,
    metaTitle: "Laughing Gas Sedation Dentistry in Bharuch | Painless Kids Dental",
    metaDescription:
      "Safe nitrous oxide (laughing gas) sedation for kids in Bharuch. Anxiety-free, painless dental treatment at Little Angels Kid's Dental Care.",
    ageGroup: "3 – 16 years",
    duration: "45 – 60 minutes",
    keywords: ["laughing gas dentist Bharuch", "nitrous oxide sedation kids", "painless pediatric dentistry"],
    careTips: [
      { title: "Light meal 2 hours before", tip: "An empty or overly full stomach can cause nausea." },
      { title: "Wear comfy clothes", tip: "Loose clothing helps your child relax in the chair." },
      { title: "Bring a comfort item", tip: "A favourite soft toy keeps young children calm." },
      { title: "Plan a quiet evening", tip: "After-effects wear off in 5 minutes but a gentle evening is ideal." },
    ],
    warningSigns: ["Severe dental anxiety or panic", "Strong gag reflex", "Special needs requiring stillness", "Long or complex treatment planned"],
    benefits: [
      "FDA-approved, safest sedation worldwide",
      "Wears off in minutes — back to school the same day",
      "Kid stays awake & responsive",
      "Eliminates fear, gagging and anxiety",
    ],
    process: [
      { step: "Pre-check", detail: "We review medical history and explain everything to you and your child." },
      { step: "Tiny nose mask", detail: "Your child breathes a sweet-smelling mix of nitrous oxide & oxygen." },
      { step: "Calm treatment", detail: "Within minutes they feel light and giggly while we work gently." },
      { step: "Quick recovery", detail: "Pure oxygen for 5 minutes — fully alert and ready to go home." },
    ],
    faqs: [
      { q: "Is laughing gas safe for children?", a: "Yes. Nitrous oxide has been used safely in pediatric dentistry for over 100 years." },
      { q: "Will my child be unconscious?", a: "No. They stay fully awake, can talk and respond — just deeply relaxed." },
    ],
  },
  {
    slug: "preventive-care-fluoride",
    title: "Preventive Care & Fluoride",
    short: "Cleanings, fluoride and sealants to stop cavities before they start.",
    description:
      "Most childhood cavities are 100% preventable. Our 6-monthly preventive program — cleaning, fluoride varnish and pit-and-fissure sealants — keeps little teeth strong and bright.",
    image: imgPreventive,
    thumb: imgPreventive,
    metaTitle: "Preventive Pediatric Dentistry in Bharuch | Fluoride & Sealants",
    metaDescription:
      "Children's dental cleaning, fluoride application and sealants in Bharuch. Prevent cavities with Dr. Yash Lalwani at Little Angels.",
    ageGroup: "1 – 16 years",
    duration: "30 minutes",
    keywords: ["fluoride treatment Bharuch", "dental sealants kids", "children cleaning"],
    careTips: [
      { title: "Cleanings every 6 months", tip: "Routine visits catch problems before they hurt or cost more." },
      { title: "Avoid food/drink 30 min after fluoride", tip: "Lets the varnish bond fully to enamel." },
      { title: "Seal molars when they erupt", tip: "Sealants are most effective on freshly erupted permanent molars." },
      { title: "Limit sticky sweets", tip: "Sugar frequency, not amount, is the biggest cavity driver." },
    ],
    warningSigns: ["Visible plaque on teeth", "Deep grooves in molars", "Frequent snacking habits", "History of cavities in siblings"],
    benefits: ["Painless cleanings", "Fluoride varnish strengthens enamel", "Sealants block 80% of cavities", "Diet & brushing coaching"],
    process: [
      { step: "Cleaning", detail: "Soft, ultrasonic cleaning to remove plaque and stains." },
      { step: "Fluoride varnish", detail: "A flavored varnish painted on for cavity protection." },
      { step: "Sealants", detail: "Invisible coating on back teeth — quick and painless." },
    ],
    faqs: [
      { q: "How often should kids get cleanings?", a: "Every 6 months for most children." },
      { q: "Are sealants safe?", a: "Absolutely. They've been used safely for over 50 years and are recommended by the WHO." },
    ],
  },
  {
    slug: "tooth-coloured-fillings",
    title: "Tooth-Coloured Fillings",
    short: "Strong, natural-looking fillings — no metal, no mercury.",
    description:
      "We only use BPA-free, tooth-coloured composite fillings that bond invisibly to your child's tooth. Faster, stronger and far better looking than old silver fillings.",
    image: imgFillings,
    thumb: imgFillings,
    metaTitle: "Tooth Coloured Fillings for Kids in Bharuch | Mercury-Free Dental",
    metaDescription:
      "Safe, white composite fillings for children in Bharuch. Mercury-free pediatric fillings at Little Angels Kid's Dental Care.",
    ageGroup: "3 – 16 years",
    duration: "30 – 45 minutes per tooth",
    keywords: ["white fillings kids Bharuch", "composite filling child", "mercury free dentistry"],
    careTips: [
      { title: "Avoid hard foods for 24 hours", tip: "Composite reaches full strength quickly but be gentle the first day." },
      { title: "Brush gently around the filling", tip: "A soft brush keeps the margin clean and decay-free." },
      { title: "Watch for sensitivity", tip: "Mild cold sensitivity for 1–2 weeks is normal." },
      { title: "Don't skip the 6-month review", tip: "We polish and check every filling at routine visits." },
    ],
    warningSigns: ["Pain on biting", "Sharp edges felt by the tongue", "Persistent sensitivity beyond 2 weeks", "Floss catching at the filling"],
    benefits: ["100% mercury-free", "Matches natural tooth colour", "Bonds to tooth — preserves more enamel", "Single visit"],
    process: [
      { step: "Numb gently", detail: "Topical gel first, then a tiny painless injection if needed." },
      { step: "Clean & shape", detail: "Decay removed with quiet, water-cooled instruments." },
      { step: "Bond & cure", detail: "Composite is layered, shaped and hardened with a blue light." },
    ],
    faqs: [
      { q: "How long do white fillings last?", a: "Typically 7–10 years on baby teeth — often longer than the tooth itself." },
    ],
  },
  {
    slug: "root-canal-pulpectomy",
    title: "Pulpectomy & Root Canals",
    short: "Save infected baby teeth — gentle, single-visit pulp therapy.",
    description:
      "When a cavity reaches the nerve, a pulpectomy (baby root canal) saves the tooth and prevents extraction. Done painlessly under local anaesthetic — and laughing gas if needed.",
    image: imgRootCanal,
    thumb: imgRootCanal,
    metaTitle: "Pulpectomy & Pediatric Root Canal in Bharuch | Save Baby Teeth",
    metaDescription:
      "Painless pulpectomy and root canal treatment for children in Bharuch by specialist pediatric dentist Dr. Yash Lalwani.",
    ageGroup: "3 – 12 years",
    duration: "45 – 60 minutes",
    keywords: ["pulpectomy Bharuch", "baby root canal", "kids root canal treatment"],
    careTips: [
      { title: "Soft food for 24 hours", tip: "Khichdi, dal, dahi-rice, smoothies — avoid crunchy snacks." },
      { title: "Don't chew on the numb side", tip: "Wait until numbness wears off (~2 hours) to prevent lip biting." },
      { title: "Crown protects the tooth", tip: "A treated tooth is brittle — the crown prevents future fracture." },
      { title: "Keep up regular check-ups", tip: "We monitor the tooth until the permanent successor erupts." },
    ],
    warningSigns: ["Throbbing pain at night", "Swelling on the gum or face", "Pus or pimple on the gum", "Loose tooth in a young child"],
    benefits: ["Saves the natural tooth", "Single-visit in most cases", "Eliminates pain & infection", "Optional laughing gas sedation"],
    process: [
      { step: "Diagnosis", detail: "Digital X-ray to confirm pulp involvement." },
      { step: "Numb & isolate", detail: "Tooth is fully numbed and isolated with a rubber dam." },
      { step: "Clean & seal", detail: "Infected pulp removed, canals cleaned and sealed in one sitting." },
      { step: "Crown", detail: "Topped with a stainless steel or zirconia crown for strength." },
    ],
    faqs: [{ q: "Why save a baby tooth?", a: "Baby teeth hold space for adult teeth. Early loss causes crowding and bite issues." }],
  },
  {
    slug: "braces-orthodontics",
    title: "Braces & Early Orthodontics",
    short: "Interceptive orthodontics and metal/ceramic braces for teens.",
    description:
      "We screen every child for bite problems by age 7. Early interceptive treatment can prevent the need for extractions later. For teens, we offer metal, ceramic and clear aligner options.",
    image: imgBraces,
    thumb: imgBraces,
    metaTitle: "Kids & Teen Braces in Bharuch | Early Orthodontics — Little Angels",
    metaDescription:
      "Braces and early orthodontic treatment for children and teens in Bharuch. Free orthodontic consultation at Little Angels.",
    ageGroup: "7 – 18 years",
    duration: "12 – 24 months",
    keywords: ["kids braces Bharuch", "teen orthodontics", "early orthodontic treatment"],
    careTips: [
      { title: "Brush after every meal", tip: "Use an orthodontic brush around brackets and wires." },
      { title: "Floss with a threader daily", tip: "Cleans under wires where plaque hides." },
      { title: "Avoid sticky/hard foods", tip: "No chewing gum, popcorn, hard chocolates or ice." },
      { title: "Wear elastics as instructed", tip: "Skipping elastics can add months to treatment time." },
    ],
    warningSigns: ["Crowded or crooked permanent teeth", "Thumb sucking past age 5", "Mouth breathing or snoring", "Upper or lower jaw looks shifted"],
    benefits: ["Free first orthodontic check", "Habit-breaking appliances", "Metal, ceramic & clear aligners", "Family discounts"],
    process: [
      { step: "Screening", detail: "Photos, scans and bite analysis." },
      { step: "Plan", detail: "We share 3D simulations of the result." },
      { step: "Treatment", detail: "Monthly visits for adjustments and progress photos." },
    ],
    faqs: [{ q: "When should braces start?", a: "Screening by age 7; active treatment usually 10–14, but it varies." }],
  },
  {
    slug: "family-dentistry",
    title: "Family Dentistry",
    short: "Cleanings, whitening and crowns for parents too.",
    description:
      "While the kids play, parents can get their own check-up done. We offer cleanings, whitening, smile makeovers, crowns and implants for the whole family.",
    image: imgFamily,
    thumb: imgFamily,
    metaTitle: "Family Dentist in Bharuch | Adults & Kids — Little Angels",
    metaDescription:
      "One clinic for the whole family. Cleanings, whitening, crowns and implants in Bharuch at Little Angels Kid's Dental Care.",
    ageGroup: "All ages",
    duration: "Varies by treatment",
    keywords: ["family dentist Bharuch", "adult dentist Bharuch", "whitening crowns implants"],
    careTips: [
      { title: "Brush 2 minutes, twice a day", tip: "Electric brushes remove ~30% more plaque." },
      { title: "Floss before bed", tip: "Removes the plaque your brush misses." },
      { title: "Limit acidic drinks", tip: "Sip water after tea, coffee or soft drinks to protect enamel." },
      { title: "Visit every 6 months", tip: "Professional cleaning prevents gum disease and tooth loss." },
    ],
    warningSigns: ["Bleeding gums", "Tooth sensitivity", "Bad breath", "Cracked or yellowing teeth"],
    benefits: ["Same-day appointments for the family", "Modern, sterilised clinic", "Transparent pricing", "EMI options"],
    process: [
      { step: "Consult", detail: "Full mouth exam and digital X-rays." },
      { step: "Plan", detail: "Written treatment plan with costs." },
      { step: "Treat", detail: "Comfortable, evidence-based dentistry." },
    ],
    faqs: [{ q: "Do you treat adults too?", a: "Yes — we are a pediatric AND family dental clinic." }],
  },
];
