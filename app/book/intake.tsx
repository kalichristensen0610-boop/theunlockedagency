"use client";
import BusinessDisclosure from "../business-disclosure";
import {useEffect,useRef,useState} from "react";
import {questions,keysFor,errorFor,cleanAnswers,type Answers} from "./questions";
import Schedule from "./scheduler";
import "./intake.css";
const review=questions.length, total=review+2;
const letters="ABCDEFGHIJ";
export default function Intake(){
 const [i,step]=useState(0),[a,set]=useState<Answers>({}),[err,warn]=useState(""),[busy,wait]=useState(false);
 const [editing,edit]=useState(false),heading=useRef<HTMLHeadingElement>(null),lock=useRef(false),applicationId=useRef(""),reviewForm=useRef<HTMLFormElement>(null);
 const q=questions[i],k=q?.name,percent=Math.round(100*(i+1)/total),multi=k==="Systems",selected=(a.Systems||"").split(" | ").filter(Boolean);
 const isReview=i===review,calendar=i>review;
 const jump=(n:number)=>{warn("");step(n)};
 useEffect(()=>{if(i>0||editing)heading.current?.focus({preventScroll:true});window.scrollTo(0,0)},[i,editing]);
 useEffect(()=>{
  if(!isReview)return;
  if(location.hostname!=="theunlockedagency.com"&&location.hostname!=="www.theunlockedagency.com")return;
  if(document.querySelector("script[data-tracking-id]"))return;
  const script=document.createElement("script");
  script.src="https://links.theunlockedagency.com/js/external-tracking.js";
  script.dataset.trackingId="tk_c426851bef934aa9962fb1bd69a5eb4b";
  script.async=true;
  script.onload=()=>{document.documentElement.dataset.agencyTracking="ready"};
  script.onerror=()=>{document.documentElement.dataset.agencyTracking="unavailable"};
  document.body.appendChild(script);
 },[isReview]);
 function advance(){edit(false);jump(editing?review:i+1)}
 function toggle(v:string){
  warn("");
  if(multi){
   const none="None of the above";
   const next=selected.includes(v)?selected.filter(x=>x!==v):v===none?[none]:[...selected.filter(x=>x!==none),v];
   set({...a,Systems:next.join(" | ")});return;
  }
  const next={...a,[k]:v};
  if(k==="Website"&&v!=="Yes")delete next["Current website"];
  if(v!=="Other")delete next["Other "+k.toLowerCase()];
  set(next);
  if(keysFor(k,next).length===1)advance();
 }
 async function submit(){
  if(lock.current||calendar)return;
  if(!isReview){
    const issue=errorFor(i,a);
    if(issue){warn(issue);return}
    advance();return
  }
  const answers=cleanAnswers(a,false);
  if(!answers){warn("Please check your answers before continuing.");return}
  // Only the completed review may be saved or sent to the form tracker.
  const interest="strategy";
  lock.current=true;wait(true);warn("");
  try{
   const id=applicationId.current ||= crypto.randomUUID();
   const res=await fetch("/api/apply",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id,answers,interest,consent:true}),signal:AbortSignal.timeout(16000)});
   if(!res.ok||!(await res.json() as {saved?: boolean}).saved)throw Error();

  }catch{
   lock.current=false;wait(false);
   warn("We couldn’t save your answers. Please try again or email info@theunlockedagency.com.");
   return;
  }
  // Emit one native submit only after a successful save, even on retries.
  try{reviewForm.current?.requestSubmit()}finally{advance()}
 }
 const input=(name:string,placeholder:string,type="text",auto="off")=><label className="uf-input" key={name}>{name==="Name"?"Full name":name==="Revenue"?"Monthly revenue (optional)":name==="Goals"?"Your goal":name}
 {name==="Goals"?<textarea name={name} value={a[name]||""} placeholder={placeholder} rows={4} maxLength={800} onChange={e=>{warn("");set({...a,[name]:e.target.value})}}/>:
 <input name={name} type={type} autoComplete={auto} maxLength={160} value={a[name]||""} placeholder={placeholder} required={name!=="Revenue"} onChange={e=>{warn("");set({...a,[name]:e.target.value})}}/>}</label>;
 const legal=<div className="uf-links"><a href="/privacy-policy" target="_blank" rel="noreferrer">Privacy Policy</a><a href="/terms" target="_blank" rel="noreferrer">Terms of Service</a></div>;
 if(calendar)return <><div className="uf-complete" role="status"><div role="progressbar" aria-label="Application progress" aria-valuenow={100} aria-valuemin={0} aria-valuemax={100} style={{height:5,background:"var(--g)",margin:"-13px 0 13px"}}/>100% · Application received. Choose a time below to confirm your call.</div><Schedule/></>;
 const extra=keysFor(k||"",a)[1];
 const single=!!q?.choices&&!multi;
 return <main className="uf">
 <div className="uf-bar"><a href="/" aria-label="The Unlocked Agency home"><img src="/the-unlocked-agency.svg" alt="The Unlocked Agency"/></a><a href="/" className="uf-close" aria-label="Close form">×</a></div>
 <section className="uf-box">
 <div className="uf-meter"><span>Book a call &nbsp; / &nbsp; {i+1} of {total}</span><b>{percent}%</b></div>
 <div className="uf-track" role="progressbar" aria-label="Application progress" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}><div style={{width:percent+"%"}}/></div>
 {i>0&&!editing&&<button type="button" className="uf-back" disabled={busy} onClick={()=>jump(i-1)}>← Back</button>}
 <div className="uf-content" key={i}>
 <h1 tabIndex={-1} ref={heading}>{isReview?"Ready to book your call?":q.title}</h1>
 {(q?.hint||isReview)&&<p>{isReview?"Review your answers, then choose a time to meet our team. We’ll talk through your goals, the investment and whether the program fits.":q.hint}</p>}
 {q?.choices&&<div className={"uf-options"+(q.choices.length>5?" uf-columns":"")}>{q.choices.map((v,n)=>{
 const checked=multi?selected.includes(v):a[k]===v;
 return <button key={v} aria-pressed={checked} type="button" onClick={()=>toggle(v)}><span>{checked?"✓":multi?"":letters[n]}</span>{v==="Other"&&k==="Industry"?"Another service business":v}</button>
 })}</div>}
 {(!single||extra)&&<div className="uf-step" onKeyDown={e=>{
  if(!isReview&&e.key==="Enter"&&!e.nativeEvent.isComposing&&e.target instanceof HTMLInputElement){
   e.preventDefault();void submit();
  }
 }}>
 {k==="Contact"&&<div className="uf-contact">{input("Name","Your name","text","name")}{input("Business name","Current or planned name","text","organization")}{input("Email","you@business.com","email","email")}{input("Phone","Your phone number","tel","tel")}</div>}
 {k==="Contact"&&<small>We’ll receive your details for phone or email follow-up only when you submit at the end. Text updates are optional when you book.</small>}
 {k==="Revenue"&&input("Revenue","A range is fine, or leave blank")}
 {k==="Goals"&&input("Goals",a.Industry==="Med spa"||a.Industry==="Aesthetics & beauty"?"For example, book 15 more consultations a month.":a.Industry==="Fitness & studios"?"For example, turn 10 trial visits into memberships.":a.Industry==="Contracting & home services"?"For example, book five more estimates a week.":"For example, book five more clients a month.")}
 {single&&extra&&input(extra,k==="Website"?"example.com":k==="Industry"?"Describe your service":"Tell us more")}
 {isReview&&<form ref={reviewForm} id="strategy-application" name="Strategy call application" method="post" action="/api/apply" onSubmit={e=>e.preventDefault()} onKeyDown={e=>{if(e.key==="Enter"&&e.target instanceof HTMLInputElement)e.preventDefault()}}>
 <div className="uf-summary">{questions.map((item,n)=><div key={item.name}><div>{keysFor(item.name,a).map(field=><label key={field}>{field}
 {field==="Systems"||field==="Goals"||(a[field]||"").length>60?<textarea readOnly name={field} rows={Math.max(2,Math.ceil((a[field]||"").length/42))} value={a[field]||""}/>:<input name={field} type={field==="Email"?"email":field==="Phone"?"tel":"text"} readOnly value={a[field]||""} placeholder="Skipped"/>}</label>)}</div><button type="button" disabled={busy} aria-label={"Edit "+item.name} onClick={()=>{edit(true);jump(n)}}>Edit</button></div>)}</div></form>}
 {err&&<div role="alert">{err}</div>}
 <button className="uf-go" type="button" onClick={()=>void submit()} disabled={busy}>{busy?"Saving…":isReview?"Submit & choose a time":editing?"Return to review":k==="Revenue"&&!a.Revenue?"Skip":"Continue"} <span>→</span></button>
 </div>}
 </div>
 </section>
 <div className="uf-foot"><span>Meet our team · 30 min · Google Meet</span>{legal}</div>
  <BusinessDisclosure />
 </main>;
}
