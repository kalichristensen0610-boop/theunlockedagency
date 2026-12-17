"use client";
import { useState } from "react";

const usd = new Intl.NumberFormat("en-US", {style:"currency",currency:"USD",maximumFractionDigits:0});
const money = (amount:number) => usd.format(Math.round(amount) || 0);

function Slider({label, amount, min, max, step, update}:{
  label:string; amount:number; min:number; max:number; step:number;
  update:(n:number)=>void;
}) {
  const display = money(amount);
  const fill = ((amount-min)/(max-min))*100;
  return <label className="spend-slider">
    <span>{label}<b>{display}</b></span>
    <input type="range" aria-label={label} min={min} max={max} step={step} value={amount}
      aria-valuetext={display} onChange={e=>update(e.currentTarget.valueAsNumber)}
      style={{backgroundImage:`linear-gradient(to right,var(--g) ${fill}%,#ffffff38 ${fill}%)`}}/>
  </label>;
}

export function BudgetComparison(){
  const [budget,setBudget]=useState(4500);
  const [fee,setFee]=useState(2000);
  const currentAds = budget - fee;
  return <section className="drawing spend" aria-labelledby="spend-title">
    <div className="wrap area">
      <div className="tag">Your marketing budget</div>
      <h2 id="spend-title">Where else could your <em>retainer go?</em></h2>
      <p style={{maxWidth:"65ch", marginBottom:"30px"}}>
        Already have a marketing team? If they took over your campaigns, how much
        more could you put into ads without increasing your monthly budget?
      </p>
      <div className="spend-inputs">
        <Slider label="Monthly budget (ads + retainer)" amount={budget} min={500} max={50000} step={250}
          update={n=>{setBudget(n);setFee(f=>Math.min(n,f))}}/>
        <Slider label="Monthly agency retainer" amount={fee} min={0} max={budget} step={50} update={setFee}/>
      </div>
      <div className="spend-breakdown">
        <div className="ad-bars">
          <div>
            <span>Ad spend today <b>{money(currentAds)}/mo</b></span>
            <div aria-hidden="true"><i style={{width: (currentAds / budget * 100) + "%"}} /></div>
          </div>
          <div>
            <span>Ad spend with your team <b>{money(budget)}/mo</b></span>
            <div aria-hidden="true"><i /></div>
          </div>
        </div>
        <div className="spend-result" aria-live="polite" aria-atomic="true">
          <span>Annual retainer you could redirect</span>
          <strong>{money(fee*12)}</strong>
          <p>{fee ? `That’s ${money(fee)} a month you could put into ads or keep in the business.` : "Your full monthly budget already goes to ads."}</p>
        </div>
      </div>
      <small>Assumes your team takes over for 12 months. Setup, software and staff time are separate costs.</small>
    </div>
  </section>
}
