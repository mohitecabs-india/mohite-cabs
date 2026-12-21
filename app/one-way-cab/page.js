import { Hero, FareTable, Cars, Faq, Trust, Footer, Btns, ONEWAY_NOTE } from "../../components/ui";
import Enquiry from "../../components/Enquiry";
import { OW_ROWS } from "../../lib/data";
import { waLink } from "../../lib/config";

export const metadata = { title: "One Way Cab Kolhapur to Pune, Goa, Mumbai | Mohite Tours & Travels", description: "One-way cabs from Kolhapur, Gadhinglaj, Belgaum and Sangli to Pune, Goa and Mumbai. One-way fare only, toll included. Call 84595 50087." };
const wa = waLink("Hi, I need a one-way cab. Pickup: ___ Drop: ___ Date: ___");
export default function Page() {
  return (
    <>
      <Hero h1="One-Way Cab: Kolhapur to Pune, Goa & Mumbai" mr="कोल्हापूर ते पुणे, गोवा, मुंबई वन-वे कॅब" sub="One-way fare only • Toll included • Dzire & Ertiga • 24x7" url={wa} />
      <section><h2>One-Way Cab Fares (Toll Included)</h2><p className="mr">वन-वे भाडे, टोल समाविष्ट</p><FareTable rows={OW_ROWS} caption="One way cab fares" note={ONEWAY_NOTE} /></section>
      <section><h2>Popular One-Way Routes</h2>
        <ul className="ticks"><li>Kolhapur to Pune</li><li>Kolhapur to Goa</li><li>Kolhapur to Mumbai</li><li>Belgaum to Goa</li><li>Daily pickup & drop: Kolhapur ⇄ Pune, Kolhapur ⇄ Goa</li></ul><Btns url={wa} /></section>
      <Cars title="Cars for One-Way Trips" />
      <Enquiry ctx="One-Way Cab" /><Trust /><Faq /><Footer wa={wa} />
    </>
  );
}
