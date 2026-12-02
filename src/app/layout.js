import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { profile } from "@/data/profile";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const description =
  "Md Ahad Shikder — Sustainable Solutions Engineering student at LAB University of Applied Sciences, entrepreneur and community leader based in Helsinki, Finland.";

export const metadata = {
  title: {
    default: `${profile.name} — Sustainability, Entrepreneurship & Community`,
    template: `%s | ${profile.name}`,
  },
  description,
  keywords: [
    "Md Ahad Shikder",
    "Ahad Shikder",
    "Sustainable Solutions Engineering",
    "LAB University of Applied Sciences",
    "Circular economy",
    "Sustainability",
    "Project coordination",
    "MAS Palvelut",
    "City Bluster ry",
    "Helsinki",
    "Finland",
  ],
  authors: [{ name: profile.name, url: profile.website }],
  creator: profile.name,
  metadataBase: new URL(profile.website),
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: profile.website,
    siteName: profile.name,
    title: `${profile.name} — Sustainability, Entrepreneurship & Community`,
    description,
    images: [{ url: profile.photo, alt: profile.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: profile.name,
    description,
    images: [profile.photo],
  },
};

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: profile.website,
  image: profile.photo,
  jobTitle: profile.role,
  email: `mailto:${profile.email}`,
  sameAs: [profile.linkedin],
  alumniOf: { "@type": "CollegeOrUniversity", name: "LAB University of Applied Sciences" },
  address: { "@type": "PostalAddress", addressLocality: "Helsinki", addressCountry: "FI" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${jakarta.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
        />
        <SmoothScroll />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
