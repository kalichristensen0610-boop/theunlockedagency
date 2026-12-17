import { brand } from "../brand";

export const metadata = {
  title: "Book a strategy call with Kali | The Unlocked Agency",
  description: "Meet Kali on Google Meet for a 30-minute strategy call about your business, your customers and your next campaign."
};
const scheduler = "https://api.leadconnectorhq.com/widget/booking/VYh0roM0ee0UWSP0BvAg";

export default function Book() {
  return <main className="call-page">
    <style>{`
      .call-page{max-width:1440px;margin:auto;padding:clamp(16px,3vw,42px)}
      .call-page .call-home{display:inline-block;margin-bottom:24px;font-weight:bold;letter-spacing:.04em}
      .call-grid{display:grid;grid-template-columns:minmax(260px,0.75fr) minmax(600px,1.55fr);gap:4vw;align-items:start}
      .call-copy{padding-top:6vh}
      .call-copy h1{font:normal clamp(44px,4.9vw,80px)/1.01 Georgia,serif;letter-spacing:-.047em;margin:20px 0}
      .call-copy em,.call-copy small{color:var(--g)}
      .call-copy p{font-size:17px;line-height:1.55;max-width:44ch}
      .call-copy small{letter-spacing:.13em;font-weight:bold;text-transform:uppercase}
      .call-page iframe{width:100%;display:block;border:0;background:white;border-radius:14px;height:clamp(580px,78dvh,1050px)}
      .call-links{font-size:14px;display:flex;flex-wrap:wrap;gap:10px 24px;padding:14px 0}
      .call-links a{text-decoration:underline;text-underline-offset:4px}
      @media(max-width:990px){.call-grid{display:block}.call-copy{padding:0}.call-copy h1{font-size:clamp(37px,7vw,54px);margin:10px 0}.call-copy p{font-size:15px;max-width:65ch;margin:10px 0 18px}.call-page iframe{height:86dvh;min-height:460px}.call-page .call-home{margin-bottom:18px}}
    `}</style>
    <a className="call-home" href="/">← {brand.name}</a>
    <div className="call-grid">
      <div className="call-copy">
        <small>Strategy call · 30 minutes · Google Meet</small>
        <h1>Let’s unlock <em>your business.</em></h1>
        <p>Tell me a little about where you’re at, what you want to do and where you want to go. I’ll use your answers to make the most of our strategy call.</p>
        <p>Choose a time after you complete the form. You’ll get a Google Meet link by email once you book.</p>
      </div>
      <div>
        <iframe title="Schedule your strategy call with Kali" src={scheduler} allow="fullscreen" />
        <div className="call-links"><a href={scheduler} target="_blank" rel="noopener noreferrer">Open calendar in a new tab ↗</a><a href="mailto:info@theunlockedagency.com">Email Kali</a><a href="/privacy-policy">Privacy Policy</a><a href="/terms">Terms of Service</a></div>
      </div>
    </div>
  </main>
}
