import BusinessDisclosure from "./business-disclosure";
import type { ReactNode } from "react";
export function Policy({title,children}:{title:string;children:ReactNode}){
 return <main className="policy-copy">
  <style>{`
    .policy-copy{max-width:800px;margin:auto;padding:48px clamp(20px,5vw,56px) 80px;overflow-wrap:anywhere}
    .policy-copy h1,.policy-copy h2{font-family:Georgia,serif;line-height:1.12;text-transform:none;font-weight:400;letter-spacing:-.03em}
    .policy-copy h1{font-size:clamp(40px,6vw,70px);margin:54px 0 12px}
    .policy-copy h2{font-size:29px;margin:36px 0 12px}
    .policy-copy p{font-size:17px;line-height:1.7;color:var(--paper);margin:0 0 16px}
    .policy-copy a{color:var(--g);text-decoration:underline;text-underline-offset:4px}
  `}</style>
  <a href="/">← The Unlocked Agency</a>
  <h1>{title}</h1><p>Effective December 16, 2026</p>
  {children}
  <h2>Contact us</h2>
  <p>The Unlocked Agency · Dallas–Fort Worth, TX<br/><a href="mailto:info@theunlockedagency.com">info@theunlockedagency.com</a><br/><a href="tel:+16822903986">(682) 290-3986</a></p>
  <p><a href="/privacy-policy">Privacy Policy</a> · <a href="/terms">Terms of Service</a> · <a href="/book">Book a strategy call</a></p>
  <BusinessDisclosure />
 </main>
}
