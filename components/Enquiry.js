"use client";
import { useState } from "react";
import { WA_NUMBER, ADS } from "../lib/config";
import { conv } from "../lib/track";

export default function Enquiry({ ctx = "Home" }) {
  const [err, setErr] = useState("");
  function submit(e) {
    e.preventDefault();
    const f = e.currentTarget.elements;
    const v = (n) => (f[n].value || "").trim();
    if (!v("name") || !/^[0-9+ ]{10,14}$/.test(v("phone")) || !v("pickup") || !v("drop") || !v("date")) {
      setErr("Please fill all 5 fields with a valid phone number.");
      return;
    }
    setErr("");
    const t = `Hi, I need a cab (${ctx} page).\nName: ${v("name")}\nPhone: ${v("phone")}\nPickup: ${v("pickup")}\nDrop: ${v("drop")}\nDate: ${v("date")}`;
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t)}`;
    conv(ADS.form, () => { window.location.href = url; });
  }
  return (
    <section id="enquiry" className="enq">
      <h2>Quick Enquiry</h2><p className="mr">चौकशी करा, WhatsApp वर उत्तर मिळवा</p>
      <form onSubmit={submit} noValidate>
        <label>Name<input name="name" autoComplete="name" required /></label>
        <label>Phone<input name="phone" type="tel" inputMode="tel" autoComplete="tel" required /></label>
        <label>Pickup<input name="pickup" required /></label>
        <label>Drop<input name="drop" required /></label>
        <label>Date<input name="date" type="date" required /></label>
        <button className="btn b-wa" type="submit">&#128172; Send on WhatsApp</button>
        <p className="note" id="ferr" role="alert">{err}</p>
      </form>
    </section>
  );
}
