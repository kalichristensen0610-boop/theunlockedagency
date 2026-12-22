import Script from "next/script";
import BusinessDisclosure from "../business-disclosure";
import "../book/intake.css";

export const metadata={title:"Discovery call prep | The Unlocked Agency",robots:{index:false}};
const id="jGfbLRzC8Kpu6NxLwGQl";
const src="https://links.theunlockedagency.com/widget/form/"+id;

export default async function Prep({searchParams}:{searchParams:Promise<{complete?:string}>}){
 if((await searchParams).complete==="1")return <main style={{maxWidth:680,margin:"auto",padding:"16vh 24px",textAlign:"center"}}><h1 style={{font:"500 44px/1.1 Georgia,serif"}}>Thanks for sharing!</h1><p style={{margin:"22px 0"}}>Our team has your answers. Your call is already booked. Check your confirmation email for the Google Meet link.</p><a href="/" style={{textDecoration:"underline"}}>Back to The Unlocked Agency</a></main>;
 return <main className="uf intake-page">
 <style>{`
 .intake-page{padding:20px clamp(12px,4vw,58px) 32px}
 .intake-page .uf-bar{max-width:1060px}
 .intake-page .uf-bar img{width:126px}
 .intake-content{width:min(100%,720px);margin:28px auto 0}
 .intake-content h1{margin:12px 0;font:500 clamp(32px,4vw,48px)/1.07 Georgia,serif;letter-spacing:-.04em;text-transform:none;color:#f5f2e9}
 .intake-content .intro{color:#d4d5cf;font:16px/1.5 Arial,sans-serif;margin:0 0 20px}
 .intake-content .steps{font:600 12px/1.5 Arial,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#bed884}
 .intake-frame{border:0;width:100%;height:2260px;display:block;background:#fff;border-radius:16px}
 .intake-help{margin:18px auto;font:14px/1.7 Arial,sans-serif;text-align:center;color:#dbddd6}
 .intake-help a{text-decoration:underline;text-underline-offset:3px}
 .intake-page footer{text-align:center;margin:10px auto;font:14px/1.6 Arial,sans-serif;color:#c6c9bf}
 @media(max-width:600px){.intake-frame{height:2700px}.intake-content{margin-top:18px}.intake-content .intro{font-size:15px}}
 `}</style>
 <div className="uf-bar"><a href="/" aria-label="The Unlocked Agency home"><img src="/the-unlocked-agency.svg" alt="The Unlocked Agency"/></a><a href="/" className="uf-close" aria-label="Close form">×</a></div>
 <section className="intake-content">
 <div className="steps">Your call is booked · Optional prep</div>
 <h1>Where do you want your business to grow?</h1>
 <p className="intro">Your Google Meet link is in your confirmation email. Tell us which services you want to book more often and what slows your team down today. Use the same email and phone you booked with. Text updates are optional.</p>
 <iframe className="intake-frame" title="Strategy call | Business questionnaire" src={src} id={"inline-"+id}
 data-layout="{'id':'INLINE'}" data-trigger-type="alwaysShow" data-trigger-value="" data-activation-type="alwaysActivated" data-activation-value="" data-deactivation-type="neverDeactivate" data-deactivation-value="" data-form-name="Strategy call | Business questionnaire" data-height="2190" data-layout-iframe-id={"inline-"+id} data-form-id={id} data-cookie-consent="true" data-cookie-consent-provider="auto"/>
 <Script src="https://links.theunlockedagency.com/js/form_embed.js" strategy="afterInteractive"/>
 <div className="intake-help"><a href={src}>Open the form separately</a> · <a href="mailto:info@theunlockedagency.com">Email our team</a><br/><a href="/privacy-policy">Privacy Policy</a> · <a href="/terms">Terms of Service</a></div>
 </section>
 <footer><BusinessDisclosure/></footer>
 </main>
}
