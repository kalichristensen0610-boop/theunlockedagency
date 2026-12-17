import BusinessDisclosure from "../business-disclosure";
const url="https://api.leadconnectorhq.com/widget/booking/VYh0roM0ee0UWSP0BvAg";
export default function Book(){
 return <main className="ua-book">
 <style>{`
 .ua-book{background:white;color:#141414;min-height:100dvh;text-align:center;padding:clamp(26px,4vw,64px) 12px 30px}
 .ua-book h1{font:700 clamp(32px,3.55vw,51px)/1.18 Georgia,"Times New Roman",serif;letter-spacing:-.035em;margin:0 auto 36px;text-transform:none;max-width:900px}
 .ua-book iframe{border:0;display:block;width:100%;height:735px;max-width:1120px;background:white;margin:0 auto}
 .ua-book .below{font:14px/1.6 Arial,sans-serif;color:#494949;display:flex;flex-wrap:wrap;gap:8px 24px;justify-content:center;align-items:center;margin:16px auto}
 .ua-book a{text-decoration:underline;text-underline-offset:3px}
 .ua-book a:hover{color:#476315}
 @media(max-width:680px){.ua-book{padding-inline:0}.ua-book h1{margin-bottom:16px;padding-inline:10px}.ua-book iframe{height:920px}.ua-book .below{padding:0 16px}}
 `}</style>
 <h1>Let’s talk about your business.</h1>
 <p style={{maxWidth:620,margin:"-8px auto 24px",padding:"0 16px",fontSize:17,color:"#414141"}}>Choose a time to meet our team on video for 30 minutes. We’ll discuss where you want to go, the systems you need and what it would cost to work together.</p>
 <iframe title="Choose a time for a strategy call with our team" src={url}/>
 <div className="below"><a href="/">The Unlocked Agency</a><a href={url} target="_blank" rel="noopener noreferrer">Open calendar separately</a><a href="/privacy-policy">Privacy Policy</a><a href="/terms">Terms of Service</a></div>
 <div className="below">Dallas–Fort Worth, TX <a href="tel:+16822903986">(682) 290-3986</a><a href="mailto:info@theunlockedagency.com">info@theunlockedagency.com</a></div>
  <BusinessDisclosure />
 </main>
}
