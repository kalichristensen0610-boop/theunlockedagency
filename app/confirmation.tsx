import BusinessDisclosure from "./business-disclosure";
import "./book/intake.css";


export function Confirmation({prepared=false}:{prepared?:boolean}) {
  return <main className="uf">
    <div className="uf-bar"><a href="/"><img src="/the-unlocked-agency.svg" alt="The Unlocked Agency home"/></a></div>
    <section style={{margin:"auto",maxWidth:620,padding:"60px 0",textAlign:"center",font:"17px/1.6 var(--display,Arial),sans-serif",color:"#e6e7df"}}>
      <p style={{color:"#bed884",fontSize:12,fontWeight:700,textTransform:"uppercase",letterSpacing:2}}>Discovery call · Google Meet</p>
      <h1 style={{margin:"16px 0 24px",font:"500 clamp(38px,6vw,62px)/1.08 Georgia,serif",letterSpacing:"-.04em",textTransform:"none",color:"#faf9f4"}}>{prepared?"Thanks for sharing!":"Thanks, you’re booked!"}</h1>
      <p>{prepared?"We’ve received your answers. We’ll review them before we meet so we can spend our time on what matters most to you.":"Your call is confirmed. If you opted in to texts, we’ll send you a link to a short prep questionnaire."}</p>
      <p style={{margin:"20px 0"}}>When it’s time to meet, open your confirmation email and click the Google Meet link.</p>
      <p>Questions? Reply to our text or <a style={{color:"#bed884",textDecoration:"underline"}} href="sms:+16822903986">text us at (682) 290-3986</a>.</p>
      <a href="/" style={{display:"inline-block",marginTop:32,borderRadius:40,padding:"12px 25px",background:"#bed884",color:"#111",fontWeight:700}}>Back to home</a>
    </section>
    <BusinessDisclosure/>
  </main>;
}
