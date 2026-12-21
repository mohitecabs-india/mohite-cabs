"use client";
import { useState, useEffect } from "react";
import { WA_NUMBER, ADS } from "../lib/config";
import { conv } from "../lib/track";
import { PLACES, estimate } from "../lib/fares";

const OTHER = "Other";
export default function Enquiry({ ctx = "Home" }) {
  const [err, setErr] = useState("");
  const [min, setMin] = useState("");
  useEffect(() => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); setMin(d.toISOString().slice(0, 10)); }, []);
  const [car, setCar] = useState("Dzire");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [fromO, setFromO] = useState("");
  const [toO, setToO] = useState("");
  const place = (sel, other) => (sel === OTHER ? other.trim() : sel);
  const est = estimate(from, to, car);
  const known = from && to && from !== OTHER && to !== OTHER && from !== to;
  function submit(e) {
    e.preventDefault();
    const f = e.currentTarget.elements;
    const v = (n) => (f[n].value || "").trim();
    const a = place(from, fromO), b = place(to, toO);
    if (!v("name") || !/^[0-9+ ]{10,14}$/.test(v("phone")) || !a || !b || !v("date")) {
      setErr("Please fill all fields, choose pickup and drop, and enter a valid phone number.");
      return;
    }
    if (a === b) { setErr("Pickup and drop cannot be the same."); return; }
    setErr("");
    const fare = est ? `${est} (one-way, toll included)` : "Please confirm the fare";
    const t = `Hi, I need a cab (${ctx} page).\nName: ${v("name")}\nPhone: ${v("phone")}\nCar: ${car}\nPickup: ${a}\nDrop: ${b}\nDate: ${v("date")}\nEstimated fare: ${fare}`;
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t)}`;
    conv(ADS.form, () => { window.location.href = url; });
  }
  const opts = (skip) => [<option key="" value="">Select location</option>, ...PLACES.filter((p) => p !== skip).map((p) => <option key={p}>{p}</option>), <option key={OTHER} value={OTHER}>Other (we will confirm fare)</option>];
  return (
    <section id="enquiry" className="enq">
      <h2>Get Fare &amp; Book on WhatsApp</h2><p className="mr">ठिकाण निवडा, अंदाजे भाडे पहा, WhatsApp वर पाठवा</p>
      <form onSubmit={submit} noValidate>
        <label>Name<input name="name" autoComplete="name" required /></label>
        <label>Phone<input name="phone" type="tel" inputMode="tel" autoComplete="tel" required /></label>
        <label>Pickup<select name="pickup" value={from} onChange={(e) => setFrom(e.target.value)}>{opts(to)}</select></label>
        <label>Drop<select name="drop" value={to} onChange={(e) => setTo(e.target.value)}>{opts(from)}</select></label>
        {from === OTHER && <label>Pickup place<input value={fromO} onChange={(e) => setFromO(e.target.value)} placeholder="Type pickup place" /></label>}
        {to === OTHER && <label>Drop place<input value={toO} onChange={(e) => setToO(e.target.value)} placeholder="Type drop place" /></label>}
        <label>Car<select name="car" value={car} onChange={(e) => setCar(e.target.value)}><option value="Dzire">Swift Dzire (4 seats)</option><option value="Ertiga">Maruti Ertiga (6-7 seats)</option></select></label>
        <label>Date<input name="date" type="date" min={min} required onClick={(e) => { try { e.currentTarget.showPicker(); } catch (x) {} }} /></label>
        <div className="est" aria-live="polite">
          {known ? (est ? <><span>Estimated fare, {car}</span><b>{est}</b><small>One-way, toll included. Final fare confirmed on WhatsApp.</small></> : <><span>{car}: {from} to {to}</span><b>Call for fare</b><small>Send on WhatsApp and we will reply with the fare.</small></>) : <span>Select pickup and drop to see the estimated fare.</span>}
        </div>
        <button className="btn b-wa" type="submit">&#128172; Send on WhatsApp</button>
        <p className="note" id="ferr" role="alert">{err}</p>
      </form>
    </section>
  );
}
