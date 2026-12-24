"use client";
import { useEffect, useState } from "react";
import BusinessDisclosure from "../business-disclosure";
const url="https://api.leadconnectorhq.com/widget/booking/VYh0roM0ee0UWSP0BvAg";
export function CalendarSection({onHome=false,consentPage=false}:{onHome?:boolean,consentPage?:boolean}){
 const [source,setSource]=useState("");
 useEffect(()=>{
  const destination=new URL(url);
  const query=new URLSearchParams(window.location.search);
  for (const key of ["utm_source","utm_medium","utm_campaign","utm_term","utm_content","utm_id","fbclid","gclid","msclkid"]){
    const val=query.get(key);
    if(val) destination.searchParams.set(key,val.slice(0,500));
  }
  setSource(destination.href);
 },[]);
 const Title=onHome?"h2":"h1";
 return <section className="ua-book" id="strategy-call" aria-labelledby="call-title">
 <style>{`
 .ua-book{scroll-margin-top:12px;background:#faf9f4;color:#141414;text-align:center;padding:clamp(30px,4vw,60px) 12px 32px}
 .ua-book #call-title{font:500 clamp(32px,3.65vw,56px)/1.08 Georgia,serif;letter-spacing:-.04em;margin:12px auto 16px;text-transform:none;max-width:830px;color:#161816}
 .ua-book .call-label{font:700 12px/1.4 Arial,sans-serif;letter-spacing:.13em;color:#51652c;text-transform:uppercase}
 .ua-book .call-intro{font:17px/1.5 Arial,sans-serif;color:#424441;max-width:620px;padding:0 14px;margin:0 auto 24px}
 .ua-book iframe{border:0;display:block;width:100%;height:755px;max-width:1120px;background:white;margin:0 auto;border-radius:16px}
 .ua-book .below{font:14px/1.6 Arial,sans-serif;color:#494949;display:flex;flex-wrap:wrap;gap:8px 24px;justify-content:center;align-items:center;margin:16px auto}
 .ua-book a{text-decoration:underline;text-underline-offset:3px}
 .ua-book a:hover{color:#476315}
 @media(max-width:680px){.ua-book{padding-inline:0}.ua-book #call-title{padding-inline:14px}.ua-book iframe{height:1220px}.ua-book .below{padding:0 16px}}
 `}</style>
 <div className="call-label">Free discovery call · 30 min · Google Meet</div>
 <Title id="call-title">Ready to own <em>your marketing?</em></Title>
 <p className="call-intro">Tell us what you want to grow and how you book customers today. We’ll talk through what to keep, what to build and whether you’re ready to put ad spend behind it.</p>
 <div id="calendar">{source&&<iframe title="Choose a time for your discovery call" src={source} loading={onHome?"lazy":"eager"}/>}</div>
 <div className="below"><a href={source||url} target="_blank" rel="noopener noreferrer">Open calendar separately</a></div>
 {consentPage&&<section aria-labelledby="updates-title" style={{margin:"0 auto 18px",background:"#f6f7f0",maxWidth:790,padding:"20px clamp(16px,3vw,30px)",borderRadius:16,textAlign:"left",font:"15px/1.55 Arial,sans-serif",color:"#242820"}}>
   <h2 id="updates-title" style={{font:"bold 22px/1.3 Georgia,serif",letterSpacing:0,textTransform:"none",margin:"0 0 6px"}}>Optional texts from The Unlocked Agency</h2>
   <p style={{margin:"0 0 12px"}}>Choose a <a href="#calendar">time above</a> and tap <strong>Select</strong>. To get texts, check the box under <strong>Enter details</strong>.</p>
   <div style={{background:"white",padding:"14px 16px",border:"1px solid #d7ddcf",borderRadius:10}}>
    <strong>Booking form preview</strong>
    <div style={{margin:"6px 0 8px"}}>Phone * &nbsp; +1 (555) 000-0000</div>
    <div style={{display:"flex",gap:10,alignItems:"flex-start"}}>
     <span aria-hidden="true" style={{flex:"0 0 17px",height:17,border:"1.5px solid #687460",borderRadius:3,marginTop:3}}/>
     <span>I’m 18+ and consent to receive automated customer care SMS from Christensen Co Marketing Agency LLC (DBA The Unlocked Agency) about my inquiry, booking links, appointment confirmations, reminders, rescheduling and cancellations. Message frequency varies. Msg &amp; data rates may apply. Reply STOP to opt out or HELP for help. Consent is optional and not required to book or purchase.</span>
    </div>
    <div style={{marginTop:8}}><a href="/privacy-policy">Privacy Policy</a> · <a href="/terms">Terms of Service</a></div>
   </div>
 </section>}
 {!onHome&&<><div className="below"><a href="/">The Unlocked Agency</a>Dallas–Fort Worth, TX <a href="tel:+16822903986">(682) 290-3986</a><a href="mailto:info@theunlockedagency.com">info@theunlockedagency.com</a></div>
 <BusinessDisclosure /></>}
 </section>
}
export default function Book(){return <main><CalendarSection consentPage/></main>}
