import { Hero, Gallery, Stats, Cta, FareTable, Cars, Faq, Trust, Footer, ONEWAY_NOTE } from "../components/ui";
import Enquiry from "../components/Enquiry";
import { HOME_ROWS } from "../lib/data";
import { WA_DEFAULT } from "../lib/config";

export default function Home() {
  return (
    <>
      <Hero h1="Taxi & One-Way Cabs from Kolhapur, Belgaum & Gadhinglaj" mr="कोल्हापूर, बेळगाव आणि गडहिंग्लज येथून टॅक्सी व वन-वे कॅब" sub="Ertiga & Dzire • 24x7 • Sanitized AC cars" url={WA_DEFAULT} />
      <Stats />
      <section id="fares"><h2>Fares (One Way, Toll Included)</h2><p className="mr">भाडे दर, टोल समाविष्ट</p>
        <FareTable rows={HOME_ROWS} caption="Taxi fares" note={ONEWAY_NOTE} />
        <p><a className="btn b-out" href="/one-way-cab">See all one-way fares</a></p>
      </section>
      <section id="services"><h2>Our Services</h2><p className="mr">आमच्या सेवा</p>
        <div className="grid3">
          <a className="svc" href="/local-taxi"><b>Local Taxi</b>Kolhapur, Belgaum, Gadhinglaj, Sangli</a>
          <a className="svc" href="/one-way-cab"><b>One-Way Cabs</b>Pay one-way fare only, toll included</a>
          <a className="svc" href="/one-way-cab"><b>Daily Pickup & Drop</b>Kolhapur ⇄ Pune, Kolhapur ⇄ Goa</a>
          <a className="svc" href="/one-way-cab"><b>Outstation</b>Mumbai, Pune, Goa, Belgaum</a>
          <a className="svc" href="/local-taxi#airport"><b>Airport Drop / Pickup</b>Goa, Belagavi, Pune, Mumbai</a>
          <a className="svc" href="/tours"><b>Temple & Darshan Tours</b>Mahalaxmi, Jyotiba, Panhala, Narsobawadi</a>
        </div>
      </section>
      <Cars />
      <Gallery />
      <Enquiry ctx="Home" />
      <Trust />
      <Faq />
      <Cta url={WA_DEFAULT} />
      <Footer wa={WA_DEFAULT} />
    </>
  );
}
