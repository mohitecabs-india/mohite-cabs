import { Hero, FareTable, Cars, Faq, Trust, Footer, Btns, GEN_NOTE } from "../../components/ui";
import Enquiry from "../../components/Enquiry";
import { LOCAL_ROWS } from "../../lib/data";
import { waLink } from "../../lib/config";

export const metadata = { title: "Local Taxi in Kolhapur, Belgaum, Gadhinglaj & Sangli | Mohite Tours & Travels", description: "Local taxi and airport transfers in Kolhapur, Belgaum, Gadhinglaj and Sangli. Dzire and Ertiga, AC, 24x7, no extra night charges. Call 84595 50087." };
const wa = waLink("Hi, I need a local taxi. City: ___ Pickup: ___ Date: ___");
export default function Page() {
  return (
    <>
      <Hero h1="Local Taxi in Kolhapur, Belgaum, Gadhinglaj & Sangli" mr="कोल्हापूर, बेळगाव, गडहिंग्लज व सांगली स्थानिक टॅक्सी" sub="Dzire & Ertiga • 24x7 • Airport drop & pickup" url={wa} chips={["24x7", "No extra night charges", "Cash / UPI"]} />
      <section><h2>Local Taxi and Airport Fares</h2><p className="mr">स्थानिक टॅक्सी व विमानतळ</p><FareTable rows={LOCAL_ROWS} caption="Local taxi fares" note={GEN_NOTE} /></section>
      <section id="airport"><h2>Airport Drop & Pickup</h2><p>On-time airport transfers, day or night, at the standard fare:</p>
        <ul className="ticks"><li>Kolhapur Airport drop</li><li>Goa Airport (GOX)</li><li>Belagavi Airport (IXG)</li><li>Pune Airport (PNQ)</li><li>Mumbai Airport (BOM)</li></ul>
        <Btns url={waLink("Hi, I need an airport transfer. Airport: ___ Pickup: ___ Date: ___")} /></section>
      <section><h2>Where we run local taxis</h2><ul className="ticks"><li>Kolhapur city</li><li>Belgaum (Belagavi) city</li><li>Gadhinglaj</li><li>Sangli</li></ul><Btns url={wa} /></section>
      <Cars title="Cars for Local Taxi" />
      <Enquiry ctx="Local Taxi" /><Trust /><Faq /><Footer wa={wa} />
    </>
  );
}
