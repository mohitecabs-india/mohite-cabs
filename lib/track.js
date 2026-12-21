import { ADS } from "./config";
export function conv(sendTo, cb) {
  let done = false;
  const fin = () => { if (!done) { done = true; cb && cb(); } };
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", "conversion", { send_to: sendTo, event_callback: fin });
    setTimeout(fin, 800);
  } else fin();
}
