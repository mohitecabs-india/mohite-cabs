import { TEL, WA_DEFAULT, waLink, REVIEWS_URL } from "../lib/config";

export const WaBtn = ({ url = WA_DEFAULT, label = "WhatsApp Now", cls = "b-wa" }) => (
  <a className={`btn ${cls}`} href={url} target="_blank" rel="noopener">&#128172; {label}</a>
);
export const CallBtn = ({ label = "Call Now", cls = "b-call" }) => (
  <a className={`btn ${cls}`} href={TEL}>&#128222; {label}</a>
);
export const Btns = ({ url }) => (<div className="btns"><WaBtn url={url} /><CallBtn /></div>);

export function Hero({ h1, mr, sub, url, chips, eyebrow = "Gadhinglaj · Kolhapur · 24x7", img = "hero" }) {
  return (
    <section className="hero">
      <div className="hero-in">
        <div className="hero-tx">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{h1}</h1>
          <p className="mr">{mr}</p>
          <p className="sub">{sub}</p>
          <Btns url={url} />
          <p className="chips">{(chips || ["24x7", "Toll included", "No extra night charges", "Cash / UPI"]).map((c) => <span key={c}>{c}</span>)}</p>
        </div>
        <figure className="hero-img"><img src={`/img/${img}.webp`} alt="Mohite Tours & Travels Ertiga taxi, Gadhinglaj" width="900" height="675" fetchPriority="high" /><figcaption>Maruti Ertiga &bull; AC &bull; 6-7 seats</figcaption></figure>
      </div>
    </section>
  );
}

export const Stats = () => (
  <div className="stats">
    <div className="stat"><b>500+</b><span>Trips completed</span></div>
    <div className="stat"><b>24x7</b><span>Day &amp; night service</span></div>
    <div className="stat"><b>Toll</b><span>Included in one-way fares</span></div>
    <div className="stat"><b>₹0</b><span>Extra night charges</span></div>
  </div>
);
export const Cta = ({ url }) => (
  <div className="cta">
    <h2>Your cab is one tap away</h2>
    <p>Call or WhatsApp Mr. Ram Mohite with pickup, drop and date. We reply fast.</p>
    <Btns url={url} />
  </div>
);

export function FareTable({ rows, caption, note }) {
  const cell = (v) => typeof v === "string" ? v : v ? `₹${v.toLocaleString("en-IN")}` : <a className="fc" href={TEL}>Call for fare</a>;
  return (
    <>
      <div className="tw">
        <table>
          <caption className="sr">{caption}</caption>
          <thead><tr><th>Route</th><th>Dzire<small>4 seats</small></th><th>Ertiga<small>6-7 seats</small></th></tr></thead>
          <tbody>{rows.map(([r, d, e]) => <tr key={r}><td>{r}</td><td>{cell(d)}</td><td>{cell(e)}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="note">{note}</p>
    </>
  );
}
export const ONEWAY_NOTE = "One-way fares include toll. Where a range is shown, call for the exact fare. Parking extra if applicable.";
export const GEN_NOTE = "Call for exact fare. Parking and entry fees extra if applicable.";

function Car({ name, type, badge, seats, price, img, gal, msg }) {
  return (
    <article className="car">
      <div className="ph">
        <svg className="csvg" viewBox="0 0 240 110" aria-hidden="true"><defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3b404c" /><stop offset="1" stopColor="#20232b" /></linearGradient></defs><ellipse cx="120" cy="98" rx="100" ry="6" fill="#000" opacity=".35" /><path d="M10 74 L18 60 Q22 53 31 51 L72 46 L98 26 Q102 23 108 23 L150 23 Q156 23 161 27 L186 46 L214 52 Q226 54 228 65 L230 76 Q230 82 224 82 L16 82 Q10 82 10 76 Z" fill="url(#cg)" stroke="#e2a920" strokeWidth="2" strokeLinejoin="round" /><path d="M101 30 L112 30 L112 45 L84 45 Z M118 30 L148 30 L170 45 L118 45 Z" fill="#0d0f13" stroke="#e2a920" strokeWidth="1" opacity=".95" /><rect x="214" y="58" width="10" height="5" rx="2" fill="#f6cd57" /><rect x="12" y="62" width="7" height="5" rx="2" fill="#c0392b" /><path d="M20 70 L222 70" stroke="#e2a920" strokeWidth="1.2" opacity=".6" /><g><circle cx="62" cy="82" r="16" fill="#0b0c10" stroke="#e2a920" strokeWidth="2" /><circle cx="62" cy="82" r="7" fill="#e2a920" /><circle cx="180" cy="82" r="16" fill="#0b0c10" stroke="#e2a920" strokeWidth="2" /><circle cx="180" cy="82" r="7" fill="#e2a920" /></g></svg>
        {img && <img src={`/img/${img}.webp`} alt={`Mohite Tours & Travels ${name}`} width="800" height="500" loading="lazy" />}
        <span className="badge">{badge}</span>
      </div>
      <div className="car-b">
        <p className="cat">{type}</p>
        <h3>{name}</h3>
        <p className="price">{price}</p>
        <ul className="specs"><li>{seats}</li><li>AC</li><li>Sanitized</li><li>24x7</li></ul>
        {gal && <div className="gal">{gal.map((g) => <img key={g} src={`/img/${g}.webp`} alt={`${name} interior`} width="480" height="300" loading="lazy" />)}</div>}
        <div className="btns sm"><WaBtn url={waLink(msg)} label="Book Now" /><CallBtn label="Call" /></div>
      </div>
    </article>
  );
}
export function Cars({ title = "Our Fleet" }) {
  return (
    <section id="fleet">
      <h2>{title}</h2><p className="mr">आमच्या गाड्या</p>
      <div className="grid3">
        <Car name="Swift Dzire" type="Sedan" badge="Best for 1-3" seats="4 seats" price="Local 8 hr / 80 km: ₹2,500" msg="Hi, I need a Swift Dzire. Pickup: ___ Drop: ___ Date: ___" />
        <Car name="Maruti Ertiga" type="SUV / MUV" badge="Family favourite" seats="6-7 seats" price="Gadhinglaj to Kolhapur: ₹3,500" img="ertiga" gal={["ertiga-front", "ertiga-dash", "ertiga-rear", "ertiga-3rd"]} msg="Hi, I need a Maruti Ertiga. Pickup: ___ Drop: ___ Date: ___" />
        <Car name="Toyota Innova Crysta" type="Premium SUV" badge="On request" seats="7 seats" price="Call for fare" img="crysta" gal={["crysta-seat1", "crysta-seat2"]} msg="Hi, I need an Innova Crysta. Pickup: ___ Drop: ___ Date: ___" />
      </div>
      <p className="note">Other cars available on request, just ask.</p>
    </section>
  );
}

export function Gallery() {
  const g = [["hero", "Ertiga with garland, ready for a trip"], ["ertiga", "Ertiga side view"], ["crysta", "Toyota Innova Crysta front"], ["ertiga-dash", "Ertiga dashboard and front seats"], ["ertiga-3rd", "Ertiga third row"], ["crysta-seat1", "Crysta leather seats"], ["ertiga-rear", "Ertiga rear seats"], ["crysta-seat2", "Crysta rear seats"], ["ertiga-front", "Ertiga front"]];
  return (
    <section id="gallery">
      <h2>Our Cars, Real Photos</h2><p className="mr">आमच्या गाड्यांचे फोटो</p>
      <div className="gallery">
        {g.map(([f, a], i) => <figure key={f} className={i === 0 ? "big" : ""}><img src={`/img/${f}.webp`} alt={`Mohite Tours & Travels: ${a}`} width="800" height="500" loading="lazy" /></figure>)}
      </div>
    </section>
  );
}

export function Faq() {
  const items = [
    ["Is it one-way fare?", "Yes. On one-way cabs you pay the one-way fare only, not the return trip. Toll is included in the one-way fares shown."],
    ["Are there extra charges at night?", "No. Night pickups cost the same as the standard fare. We are available 24x7."],
    ["Do I need to book in advance?", "Advance booking is best, especially for airport drops and long routes. Call or WhatsApp us with pickup, drop and date. For urgent rides, call and we will send the nearest car."],
    ["How can I pay?", "You can pay by cash or UPI."],
  ];
  return (
    <section id="faq"><h2>FAQ</h2><p className="mr">नेहमी विचारले जाणारे प्रश्न</p>
      {items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
    </section>
  );
}

export function Trust() {
  return (
    <section id="trust">
      <div className="two"><div>
      <h2>Why Book With Mohite Tours &amp; Travels</h2><p className="mr">आमच्यासोबत का प्रवास करावा</p>
      <p className="hl">500+ trips completed</p>
      <ul className="ticks">
        <li><b>24x7 service</b>, day or night, no extra night charges</li>
        <li><b>Toll included</b> in one-way fares</li>
        <li><b>Sanitized AC cars</b> every trip</li>
        <li><b>Experienced local drivers</b> who know the roads</li>
        <li><b>Local business</b> in Gadhinglaj, owner Mr. Ram Mohite</li>
      </ul>
      <p><a className="btn b-out" href={REVIEWS_URL} target="_blank" rel="noopener">Review us on Google</a></p>
      </div><div>
      <h3>Find us in Gadhinglaj</h3>
      <iframe className="map" title="Mohite Tours & Travels, Gadhinglaj" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30666.86657904791!2d74.32185265!3d16.22818615!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc0f0970a0b2eb7%3A0x6b876fc1b3026dd0!2sGadhinglaj%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" />
      <p className="addr">Mohite Tours &amp; Travels, Gadhinglaj, Kolhapur district, Maharashtra</p>
      </div></div>
    </section>
  );
}

export { default as Header } from "./Nav";
export function Footer({ wa }) {
  return (
    <>
      <footer>
        <p><b>Mohite Tours &amp; Travels</b><br />Gadhinglaj, Kolhapur district, Maharashtra<br />Phone / WhatsApp: <a href={TEL}>+91 84595 50087</a><br />Email: <a href="mailto:ramumohite600@gmail.com">ramumohite600@gmail.com</a></p>
        <p><a href="/">Home</a> · <a href="/local-taxi">Local Taxi</a> · <a href="/one-way-cab">One-Way Cab</a> · <a href="/tours">Tours</a> · <a href="/privacy-policy">Privacy Policy</a></p>
        <p className="cp">&copy; Mohite Tours &amp; Travels. Available 24x7.</p>
      </footer>
      <div className="sticky"><WaBtn url={wa} /><CallBtn /></div>
    </>
  );
}
