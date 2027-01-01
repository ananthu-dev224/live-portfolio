import { Outfit, Ovo } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const ovo = Ovo({
  subsets: ["latin"],
  weight: ["400"],
});

const siteUrl = "https://ananthuks.online";
const siteTitle = "Ananthu K S | Full Stack AI Solutions Engineer";
const siteDescription =
  "Full Stack AI Solutions Engineer and founder of Enovix Tech. Designing end-to-end digital products, intelligent automation, and scalable software systems for modern businesses.";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: siteTitle,
      description: siteDescription,
      inLanguage: "en-IN",
      publisher: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Ananthu K S",
      url: siteUrl,
      image: `${siteUrl}/og-image.png`,
      jobTitle: "Full Stack AI Solutions Engineer",
      description: siteDescription,
      email: "ananthu9526official@gmail.com",
      telephone: "+919526952719",
      knowsAbout: [
        "Full Stack AI Solutions",
        "Solutions Architecture",
        "AI Integration",
        "AI Agents",
        "Product Engineering",
        "Technical Leadership",
        "Software Consulting",
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Thrissur",
        addressRegion: "Kerala",
        addressCountry: "IN",
      },
      sameAs: [
        "https://github.com/ananthu-dev224",
        "https://www.linkedin.com/in/ananthu-k-s-403512291/",
        "https://twitter.com/dev_aks224",
        "https://instagram.com/___ananthu__",
      ],
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profile`,
      url: siteUrl,
      name: siteTitle,
      description: siteDescription,
      mainEntity: { "@id": `${siteUrl}/#person` },
      isPartOf: { "@id": `${siteUrl}/#website` },
    },
  ],
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#111111" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Ananthu K S",
  },
  description: siteDescription,
  applicationName: "Ananthu K S Portfolio",
  keywords: [
    "Ananthu K S",
    "Full Stack AI Solutions Engineer",
    "AI Solutions Engineer",
    "Enovix Tech",
    "AI Integration",
    "AI Agents",
    "Solutions Architecture",
    "Product Engineering",
    "Software Consultancy",
    "Technical Leadership",
    "India",
    "Kerala",
    "Portfolio",
  ],
  authors: [{ name: "Ananthu K S", url: siteUrl }],
  creator: "Ananthu K S",
  publisher: "Ananthu K S",
  category: "technology",
  alternates: {
    canonical: "/",
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "profile",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Ananthu K S",
    title: siteTitle,
    description: siteDescription,
    firstName: "Ananthu",
    lastName: "K S",
    username: "ananthu-dev224",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ananthu K S — Full Stack AI Solutions Engineer",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og-image.png"],
    creator: "@dev_aks224",
    site: "@dev_aks224",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  appleWebApp: {
    title: "Ananthu K S",
    capable: true,
    statusBarStyle: "default",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className="scroll-smooth">
      <body
        className={`${outfit.className} ${ovo.className} antialiased leading-8 overflow-x-hidden`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
