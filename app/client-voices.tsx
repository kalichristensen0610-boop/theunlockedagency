"use client";
const clips=[
  ["cta-plumbing-100","CTA Plumbing 100","Plumbing · Nampa, Idaho"],
  ["aesthetics-barn","The Aesthetics Barn","Medical aesthetics"]
] as const;
export default function ClientVoices({standalone=false}:{standalone?:boolean}){
 const Title=standalone?"h1":"h2";
 return <section id="client-voices" className="wrap voices" aria-labelledby="voices-title">
  <div className="voices-copy"><div className="tag">Client stories</div>
  <Title id="voices-title">Hear it from <em>the owners.</em></Title>
  <p>From plumbing to medical aesthetics, the first conversation matters. Hear what working with our team has been like for two business owners.</p>
  <div className="first-win"><strong>Within the first month</strong><p>That’s when our clients close their first project on average, based on our client tracking. Timing varies by service, market and sales cycle.</p></div>
  <a className="link" href={standalone?"/#strategy-call":"#strategy-call"}>Book a Discovery Call ↗</a></div>
  {clips.map(([slug,name,trade])=><figure key={slug}>
    <video controls playsInline preload="none" width="512" height="910" aria-label={name+" testimonial"} poster={"/"+slug+".webp"} src={"/"+slug+".mp4"}
     onPlay={e=>{const current=e.currentTarget;current.closest("section")?.querySelectorAll("video").forEach(video=>{if(video!==current)video.pause()})}}/>
    <figcaption><strong>{name}</strong>{trade}</figcaption>
  </figure>)}
 </section>
}
