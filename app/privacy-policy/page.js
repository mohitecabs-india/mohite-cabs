import { Footer } from "../../components/ui";
import { WA_DEFAULT, TEL } from "../../lib/config";
export const metadata = { title: "Privacy Policy | Mohite Tours & Travels", description: "Privacy policy of Mohite Tours & Travels, Gadhinglaj." };
export default function Page() {
  return (
    <>
      <section className="doc"><h1>Privacy Policy</h1>
        <p>Mohite Tours &amp; Travels ("we") runs this website to take taxi enquiries. This page explains what we collect and why.</p>
        <h2>What we collect</h2><p>When you use the enquiry form, we only use the details you type (name, phone, pickup, drop, date) to open a WhatsApp message to us. This site does not store them on a server. When you call or message us, we receive your phone number and the details you share.</p>
        <h2>How we use it</h2><p>We use your details only to quote fares, confirm bookings and contact you about your trip. We do not sell your information.</p>
        <h2>Analytics and advertising</h2><p>We use Google Ads and Google tag (gtag.js) to measure how many people call or message us after seeing our ads. Google may use cookies for this. You can control cookies in your browser and manage ad settings at <a href="https://adssettings.google.com" rel="noopener">adssettings.google.com</a>.</p>
        <h2>Third parties</h2><p>WhatsApp and Google Maps are run by their own companies and follow their own privacy policies.</p>
        <h2>Contact</h2><p>Mohite Tours &amp; Travels, Gadhinglaj, Maharashtra. Email: <a href="mailto:ramumohite600@gmail.com">ramumohite600@gmail.com</a>. Phone: <a href={TEL}>+91 84595 50087</a>.</p>
      </section>
      <Footer wa={WA_DEFAULT} />
    </>
  );
}
