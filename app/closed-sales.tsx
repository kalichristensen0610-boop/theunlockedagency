"use client";
import {useEffect, useState} from "react";
import "./closed-sales.css";

const sales = [
  ["Fort Worth Concrete", "Residential Driveway Installation", 2200000],
  ["Rugged American Exteriors", "Custom Outdoor Living Space", 48500],
  ["Ironwood Remodeling", "Luxury Kitchen Remodel", 72000],
  ["Summit Ridge Roofing", "Full Roof Replacement", 24800],
  ["Magnolia Aesthetics", "Annual Injectable Membership", 3600],
  ["Lone Star Pools", "Custom Inground Pool & Spa", 118000],
  ["Red River Fencing", "Cedar Privacy Fence", 12750],
  ["Haven Med Spa", "Full Facial Rejuvenation Package", 4500],
  ["Blackstone Builders", "Custom Home Construction", 875000],
  ["Evergreen Landscaping", "Backyard Transformation", 38900],
  ["Precision HVAC", "Complete HVAC Replacement", 16800],
  ["Oak & Stone Interiors", "Primary Bathroom Remodel", 34500],
  ["Radiance Skin Studio", "Laser Treatment Package", 2800],
  ["Patriot Metal Buildings", "Custom 40×60 Shop", 96000],
  ["Blue Ridge Plumbing", "Whole-Home Repipe", 14200],
  ["Southern Shade Outdoor Living", "Attached Patio Cover", 18750],
  ["Elevate Wellness", "Six-Month Wellness Program", 3200],
  ["Heritage Foundation Repair", "Residential Foundation Repair", 22400],
  ["Apex Electrical Solutions", "Whole-Home Electrical Upgrade", 19500],
] as const;

export default function ClosedSales(){
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hover, setHover] = useState(false);
  const [expanded, setExpanded] = useState(false);
  useEffect(()=>{
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const sync = () => setPlaying(motion.matches);
    sync();
    motion.addEventListener("change",sync);
    return ()=>motion.removeEventListener("change",sync);
  },[]);
  useEffect(()=>{
    if(!playing || hover || expanded) return;
    const timer = window.setInterval(()=>{
      if(!document.hidden) setIndex(i=>(i+1)%sales.length);
    },7000);
    return ()=>window.clearInterval(timer);
  },[playing,hover,expanded]);
  function move(by:number){
    setPlaying(false);
    setIndex(i=>(i+by+sales.length)%sales.length);
  }
  const shown = expanded ? sales : [0,1,2].map(n=>sales[(index+n)%sales.length]);
  return <section className="wins light" id="recent-sales" aria-labelledby="sales-heading">
    <div className="wrap">
      <div className="wins-head">
        <div>
          <h2 id="sales-heading">Real businesses. <em>Real results.</em></h2>
          <p>A form submission is only the beginning. Here’s a look at the work our clients have booked and the value of each sale.</p>
        </div>
        <div className="wins-actions">
          <button className="wins-toggle" type="button" aria-expanded={expanded} aria-controls="sale-list" onClick={()=>setExpanded(!expanded)}>
            {expanded?"Show fewer":"View all "+sales.length} <span aria-hidden="true">{expanded?"−":"+"}</span>
          </button>
          {!expanded && <>
            <button type="button" aria-label="Previous sale" onClick={()=>move(-1)}>←</button>
            <button type="button" aria-label={playing?"Pause sales":"Play sales"} onClick={()=>setPlaying(!playing)}>
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="currentColor"><path d={playing?"M3 2h3.5v12H3zM9.5 2H13v12H9.5z":"M3 1l11 7-11 7z"}/></svg>
            </button>
            <button type="button" aria-label="Next sale" onClick={()=>move(1)}>→</button>
          </>}
        </div>
      </div>
      <ul className={expanded?"sale-list all-sales":"sale-list"} id="sale-list" aria-live={playing?"off":"polite"} aria-atomic="true"
        onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)}>
        {shown.map(([company,service,amount])=>
          <li key={company}>
            <div className="sale-line"><span><svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18"><circle cx="10" cy="10" r="10" fill="var(--g)"/><path d="M5 10l3 3 7-7" fill="none" stroke="#14221e" strokeWidth="2"/></svg>Recently closed</span><strong>${amount.toLocaleString("en-US")}</strong></div>
            <b>{company}</b>
            <span>{service}</span>
          </li>
        )}
      </ul>
      <div className="wins-book">
        <p>What would you like to book more of?</p>
        <a className="cta" href="#strategy-call">Book a Discovery Call <span aria-hidden="true">→</span></a>
      </div>
    </div>
  </section>
}

const featured = [[1,"Outdoor living"],[3,"Roofing"],[2,"Remodeling"],[10,"HVAC"],[9,"Landscaping"]] as const;
const usd=(v:number)=>"$"+v.toLocaleString("en-US");
export function ProjectGraph(){
  return <figure className="project-graph" aria-label="Five selected client projects by contract value">
    <figcaption><span className="graph-dot"/>Selected client wins<a href="#recent-sales">View sales ↓</a></figcaption>
    <div className="graph-total">{usd(featured.reduce((sum,[i])=>sum+sales[i][2],0))}</div>
    <div className="graph-caption">Combined value of five closed projects</div>
    <div className="project-bars">
      {featured.map(([i,label])=><div key={label} className="project-col" title={sales[i][0]+" · "+sales[i][1]}>
        <div className="project-fill" style={{height:(sales[i][2]/80000*100)+"%"}}><span>{usd(sales[i][2])}</span></div>
        <small>{label}</small>
      </div>)}
    </div>
    <div className="graph-note">Contract values across different businesses. Individual results vary.</div>
  </figure>
}
