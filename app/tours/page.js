import { Hero, FareTable, Cars, Faq, Trust, Footer, Btns, GEN_NOTE } from "../../components/ui";
import Enquiry from "../../components/Enquiry";
import { TOUR_ROWS } from "../../lib/data";
import { waLink } from "../../lib/config";

export const metadata = { title: "Kolhapur Darshan & Maharashtra Tour Car with Driver | Mohite Tours & Travels", description: "Kolhapur temple tours, Maharashtra Darshan and car hire with driver. Mahalaxmi, Jyotiba, Panhala, Narsobawadi. Call 84595 50087." };
const wa = waLink("Hi, I want a tour car. Tour: ___ Date: ___ People: ___");
export default function Page() {
  return (
    <>
      <Hero h1="Kolhapur Temple Tours & Maharashtra Darshan" mr="कोल्हापूर देवदर्शन व महाराष्ट्र दर्शन" sub="Car hire with driver • Ertiga & Dzire • 24x7" url={wa} chips={["24x7", "Experienced drivers", "Cash / UPI"]} />
      <section><h2>Tour Fares</h2><p className="mr">टूर भाडे</p><FareTable rows={TOUR_ROWS} caption="Tour fares" note={GEN_NOTE} /></section>
      <section><h2>Temple & Darshan Tours</h2>
        <ul className="ticks"><li><b>Kolhapur Darshan:</b> Mahalaxmi (Ambabai) Temple</li><li><b>Jyotiba</b> Temple</li><li><b>Panhala</b> Fort</li><li><b>Narsobawadi</b> Datta Temple</li><li><b>Maharashtra Darshan:</b> multi-day tours by car</li><li><b>Car hire with driver</b> for family trips</li></ul><Btns url={wa} /></section>
      <Cars title="Cars for Tours" />
      <Enquiry ctx="Tours" /><Trust /><Faq /><Footer wa={wa} />
    </>
  );
}
