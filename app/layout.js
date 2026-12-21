import Script from "next/script";
import "./globals.css";
import Tracker from "../components/Tracker";
import { Header } from "../components/ui";
import { ADS } from "../lib/config";

export const metadata = {
  title: "Kolhapur Taxi & One Way Cab | Mohite Tours & Travels | Call 84595 50087",
  description: "Taxi and one-way cabs from Kolhapur, Belgaum, Gadhinglaj and Sangli. Ertiga and Dzire, sanitized AC cars, toll included, 24x7. Call or WhatsApp +91 84595 50087.",
  icons: { icon: "/img/logo.webp" },
};
export const viewport = { width: "device-width", initialScale: 1, themeColor: "#0b3d91" };

const ld = { "@context": "https://schema.org", "@type": "TaxiService", name: "Mohite Tours & Travels", telephone: "+918459550087", email: "ramumohite600@gmail.com", image: "/img/logo.webp", address: { "@type": "PostalAddress", addressLocality: "Gadhinglaj", addressRegion: "Maharashtra", addressCountry: "IN" }, areaServed: ["Kolhapur", "Gadhinglaj", "Belagavi", "Sangli"], openingHours: "Mo-Su 00:00-23:59" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} /></head>
      <body>
        <Header />
        <main>{children}</main>
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${ADS.id}`} strategy="afterInteractive" />
        <Script id="gtag-init" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${ADS.id}');`}</Script>
        <Tracker />
      </body>
    </html>
  );
}
