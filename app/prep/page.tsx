export const metadata={title:"Prepare for your call | The Unlocked Agency",robots:{index:false}};
const url="https://api.leadconnectorhq.com/widget/form/069ZJToI9dM6Hrhosdvs";
export default function Prep(){
 return <main className="ua-prep">
 <style>{`
 .ua-prep{background:#faf9f5;color:#181818;text-align:center;min-height:100dvh;padding:40px 12px}
 .ua-prep h1{font:700 clamp(35px,4vw,56px)/1.15 Georgia,serif;letter-spacing:-.04em;text-transform:none;margin:16px auto}
 .ua-prep p{max-width:580px;margin:12px auto;font:17px/1.5 Arial,sans-serif}
 .ua-prep a{color:#465e18;text-decoration:underline}
 .ua-prep iframe{display:block;width:100%;max-width:800px;height:1890px;border:0;margin:18px auto}
 @media(max-width:650px){.ua-prep iframe{height:2230px}}
 `}</style>
 <strong>You’re booked! Check your email for your Google Meet link.</strong>
 <h1>Let’s unlock your business.</h1>
 <p>Tell me a little about where you’re at, what you want to do and where you want to go. I’ll use your answers to make the most of our strategy call.</p>
 <p>This step is optional. Use the same email you booked with so I can match your answers to your call.</p>
 <a href="/">Skip for now and return to The Unlocked Agency</a>
 <iframe src={url} title="Optional strategy call preparation form"/>
 <a href={url}>Open the questionnaire separately</a> · <a href="/privacy-policy">Privacy Policy</a> · <a href="/terms">Terms</a>
 </main>
}
