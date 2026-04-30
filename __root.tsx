import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import appCss from "../styles.css?url";
import { CLINIC } from "@/data/clinic";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-hero px-4">
      <div className="max-w-md text-center">
        <p className="font-script text-3xl text-magenta">Oops…</p>
        <h1 className="mt-2 font-display text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-3 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link to="/" className="inline-flex items-center justify-center rounded-full bg-gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft">
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

const localBusinessLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: CLINIC.name,
  image: `${CLINIC.baseUrl}/og-image.jpg`,
  url: CLINIC.baseUrl,
  telephone: CLINIC.phone,
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: `${CLINIC.address.street}, ${CLINIC.address.landmark}`,
    addressLocality: CLINIC.address.city,
    addressRegion: CLINIC.address.state,
    postalCode: CLINIC.address.postal,
    addressCountry: CLINIC.address.country,
  },
  geo: { "@type": "GeoCoordinates", latitude: CLINIC.geo.lat, longitude: CLINIC.geo.lng },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"], opens: "10:00", closes: "21:00" },
  ],
  aggregateRating: { "@type": "AggregateRating", ratingValue: CLINIC.rating.value, reviewCount: CLINIC.rating.count },
  medicalSpecialty: ["PediatricDentistry","Orthodontic","Dentistry"],
};

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Little Angels Kid's Dental Care | Pediatric Dentist in Bharuch" },
      { name: "description", content: "Bharuch's most-loved pediatric & family dental clinic. Painless dentistry for kids with laughing gas sedation by Dr. Yash Lalwani. Book today." },
      { name: "author", content: "Little Angels Kid's Dental Care" },
      { name: "theme-color", content: "#0d8a8c" },
      { name: "robots", content: "index, follow" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: CLINIC.name },
      { property: "og:title", content: "Little Angels Kid's Dental Care | Pediatric Dentist in Bharuch" },
      { property: "og:description", content: "Painless, premium pediatric dentistry in Bharuch by Dr. Yash Lalwani. Laughing gas sedation, braces, family dentistry." },
      { property: "og:locale", content: "en_IN" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Caveat:wght@600&display=swap" },
      { rel: "canonical", href: CLINIC.baseUrl },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(localBusinessLd) },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() { return <Outlet />; }
