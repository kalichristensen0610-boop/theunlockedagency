"use client";
import BusinessDisclosure from "./business-disclosure";
import { useEffect, useState } from "react";
import { BudgetComparison } from "./budget-comparison";
import { brand as b } from "./brand";
import { Callback } from "./callback";
function Motion() {
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const desktop = matchMedia("(pointer:fine) and (min-width:820px)");
    const hero = document.querySelector<HTMLElement>(".hero")!;
    const art = hero.querySelector<HTMLElement>(".art")!;
    const bar = document.querySelector<HTMLElement>(".reading")!;
    let frame = 0;
    const animations = new Set<Animation>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const { target: el, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          io.unobserve(el);
          if (!motion.matches || el.getBoundingClientRect().top < 0) continue;
          const left = el.matches("h2"),
            big = el.matches(".end h2,#lead-options"),
            image = el.matches(".photo");
          const dx = desktop.matches ? 74 : 28;
          const transform = big
            ? "translateY(30px) scale(.76)"
            : image
              ? "scale(.94)"
              : "translateX(" + (left ? -dx : dx) + "px)";
          const animation = el.animate(
            [
              {
                opacity: 0.08,
                transform,
                clipPath: image ? "inset(0 100% 0 0)" : "inset(-12%)",
              },
              { opacity: 1, transform: "none", clipPath: "inset(-12%)" },
            ],
            {
              duration: big || image ? 920 : 680,
              easing: "cubic-bezier(.18,.8,.22,1)",
            },
          );
          animations.add(animation);
          animation.onfinish = () => animations.delete(animation);
        }
      },
      { threshold: 0.08 },
    );
    document
      .querySelectorAll(
        "main h2,.steps article,.handoff>div+div,.photo",
      )
      .forEach((el) => io.observe(el));
    function paint() {
      frame = 0;
      const range = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform =
        "scaleX(" +
        Math.min(1, Math.max(0, scrollY / Math.max(1, range))) +
        ")";
      if (!motion.matches) {
        animations.forEach((a) => a.cancel());
        animations.clear();
        art.style.translate = "";
        reset();
        return;
      }
      if (scrollY < 1300)
        art.style.translate = "0 " + Math.min(36, scrollY * 0.055) + "px";
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function move(e: PointerEvent) {
      if (!motion.matches || !desktop.matches) return;
      const box = hero.getBoundingClientRect();
      art.style.setProperty("--dx", (e.clientX / innerWidth - 0.5) * 22 + "px");
      art.style.setProperty(
        "--dy",
        ((e.clientY - box.top) / box.height - 0.5) * 16 + "px",
      );
    }
    function reset() {
      art.style.removeProperty("--dx");
      art.style.removeProperty("--dy");
    }
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", reset);
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    schedule();
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", reset);
      motion.removeEventListener("change", schedule);
      animations.forEach((a) => a.cancel());
    };
  }, []);
  return <div className="reading" aria-hidden="true" />;
}
function Logo() {
  return (
    <a href="#top" className="logo">
      <img src={b.logo} alt={b.name} />
    </a>
  );
}
export default function Home() {
  const [show, open] = useState(false);
  const book = () =>
    b.links.calendar ? location.assign(b.links.calendar) : open(true);
  const button = (
    <button className="cta book" onClick={book}>
      Book a Call
    </button>
  );
  return (
    <div id="top">
      <Motion />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="wrap">
        <Logo />
        <nav>
          <a href="#how">How It Works</a>
          <a href="#about">Our Story</a>
          <a href="/testimonials">Testimonials</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a href="#about" className="mobileStories">
          Our Story
        </a>
        <button className="member" onClick={book}>
          Book a Call
        </button>
      </header>
      <main id="main">
        <section className="hero">
          <div className="wrap">
            <div className="copy">
              <div className="tag">The anti-agency agency</div>
              <h1>
                <span>Bring marketing</span>
                <span><em>in-house.</em></span>
              </h1>
              <p>
                We help contractors and service businesses run their own ads. We build your website, connect your CRM and teach you to track every lead from the first call to the paid invoice.
              </p>
              <div className="independent">12 weeks. 30 minutes a week. No required retainer.</div>
              <div className="actions">{button}<a className="jump-story" href="#about">Meet Kali &amp; Caleb <span aria-hidden="true">↓</span></a></div>
            </div>
          </div>
          <div className="art lock-stage">
            <div className="lock-graphic">
              <span className="lock-assembly" aria-hidden="true">
                <img className="bolt lift"
                  src="/lock-shackle.webp" alt="" width="1200" height="1200" fetchPriority="high" />
                <img className="case" src={b.art} alt="" width="1200" height="1200" fetchPriority="high" />
              </span>
            </div>
          </div>
        </section>
        <section className="track-record" aria-label="Client results and typical launch time">
          <dl className="wrap">
            <div><dt>Contractors served</dt><dd>200+</dd></div>
            <div><dt>Client revenue</dt><dd>$40M+</dd></div>
            <div><dt>Typical launch time</dt><dd>7 days</dd></div>
          </dl>
        </section>
        <div className="strip">
          <div className="trade-caption">For contractors and service businesses ready to grow</div>
          <div className="belt">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} aria-hidden={i !== 0}>
                {[
                  "General contractors", "Roofing", "Concrete", "HVAC", "Plumbing", "Remodeling",
                  "Landscaping", "Electrical", "Home cleaning", "Med spas", "Aesthetics",
                  "Fitness studios", "Salons", "Health & wellness", "Professional services",
                ].map((t) => (
                  <span key={t}>
                    {t}
                    <b>//</b>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section className="wrap area grid handoff options" aria-labelledby="three-options">
          <div>
            <div className="tag">For contractors &amp; service businesses</div>
            <h2 id="three-options">It used to feel like you had <em>three options.</em></h2>
            <img className="trades-photo" src={b.trades} loading="lazy" width="1536" height="1024" alt="Roofing, framing and HVAC work on residential jobs" />
          </div>
          <div className="choices">
            <p><strong>Hire an agency.</strong> A $2,000–$5,000 monthly retainer can eat up a big part of your budget before you spend a dollar on ads.</p>
            <p><strong>Buy shared leads.</strong> Ever paid for a lead through Angi or HomeAdvisor only to find three other contractors already called? Now you’re competing on price.</p>
            <p><strong>Buy a course.</strong> Where do you fit 40 hours of lessons between estimates, jobs and payroll? And you still have to build everything yourself.</p>
          </div>
        </section>
        <section className="light" id="how">
          <div className="area wrap grid">
            <div>
              <div className="tag">The fourth option · 12 weeks</div>
              <h2>We build it. <em>You learn to run it.</em></h2>
              <p>We build around the way you quote, schedule and invoice. Bring your numbers to a 30-minute video call each week. We’ll work through them together.</p>
              <div className="actions">{button}</div>
            </div>
            <div className="steps">
              {[
                [
                  "Week 1 // Launch together",
                  "We build or update your website and landing pages, connect call tracking and set up your CRM. Together, we launch your first ads, typically within seven days.",
                ],
                [
                  "Weeks 2–11 // Work side by side",
                  "We automate follow-up on open estimates, trace paid work back to the ads that brought it in and teach you how to adjust your budget.",
                ],
                [
                  "Week 12 // Take the lead",
                  "You run the review. You leave with a written playbook and full access to your website, ads, contacts and automations. Keep it in-house or hire us to manage it.",
                ],
              ].map(([t, ...paragraphs]) => (
                <article key={t}>
                  <h3>{t}</h3>
                  {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </article>
              ))}
            </div>
          </div>
        </section>
        <ServiceExample />
        <ClientVoices />
        <section id="about" className="wrap area grid story" aria-labelledby="owners-name">
          <div className="owner-portrait">
            <div className="photo owners">
              <img loading="lazy" src={b.portrait} alt="Kali and Caleb Christensen" width="1147" height="1371" />
            </div>
            <div className="portrait-note">Founders of The Unlocked Agency <span>North Texas</span></div>
          </div>
          <div className="story-text">
            <div className="tag">Our story · In Kali’s words</div>
            <h2 id="owners-name">Kali &amp; Caleb <em>Christensen</em></h2>
            <p>I’ve spent ten years in marketing. Within my first year at one of the country’s largest marketing companies, I became the top sales rep in my market. I loved working with contractors. But too often, what we delivered fell short of what I’d promised them.</p>
            <p>I was the one who’d asked them to trust me with thousands of dollars. When all I could show them was a report full of clicks, I felt like I’d let them down.</p>
            <p>So I opened my own agency and asked contractors to show me where they were losing work. Was it the time it took to return a call? An estimate nobody followed up on? Their answers shaped what we built. In our first year, we helped businesses generate over $20 million in revenue.</p>
            <p>My husband, Caleb, brought years of sales and contracting experience. Together we built <strong>Rugged American Exteriors</strong> here in North Texas and collected seven figures in six months. Now when a homeowner calls while we’re out on a job, it’s our own estimate on the line.</p>
            <p>Building a business we could run on our own terms changed our family’s life. We started The Unlocked Agency to help other families do the same.</p>
            <blockquote>“If you choose to keep working with us, we want it to be because we’ve earned it.”</blockquote>
            <div className="actions">{button}</div>
          </div>
        </section>
        <BudgetComparison />
        <section className="light" id="faq">
          <div className="wrap grid area">
            <h2>
              What business owners <em>ask us most.</em>
            </h2>
            <div>
              {[
                [
                  "Is my business a good fit?",
                  "We work best with contractors and service business owners who are already booking work, have a budget for growth and want to learn how to run their marketing. You or someone on your team should be able to join us for 30 minutes each week.",
                ],
                [
                  "What do I keep after 12 weeks?",
                  "You keep your website, landing pages, ad accounts, contacts, campaign history, automations and written playbook. Your team has admin access from day one. You can change an offer or launch a campaign without asking us for permission.",
                ],
                [
                  "Are my leads shared with other contractors?",
                  "No. A homeowner who calls or fills out your form goes directly into your CRM. We never resell that inquiry to another crew.",
                ],
                [
                  "What happens on the first call?",
                  "You’ll meet the team you’d work with. We’ll talk about where you want to take your business, what we’d build together and the time and budget involved. Then we’ll decide together whether the 12-week program makes sense.",
                ],
                [
                  "What happens if I’m on a job and miss a call?",
                  "We can log the caller in your CRM, alert the right person and create a follow-up task. We set up automated text replies only for people who have opted in.",
                ],
                [
                  "Can I keep my website or booking software?",
                  "We’ll check your current setup together. Where your tools support it, we connect your booking or invoicing software to your CRM so you can follow a lead through to payment.",
                ],
                [
                  "What can go live in seven days?",
                  "Your first campaign typically launches within a week of getting access to your accounts, photos and offer details. A full website, custom integrations or ad approvals can take longer.",
                ],
                [
                  "Will I need to keep paying an agency?",
                  "No. We quote the build and training together. Ongoing management is optional. You still budget for your ads, software and hosting.",
                ],
                [
                  "What if I want to try a different ad platform?",
                  "We’ll show you how to connect a new campaign to the same CRM, track where inquiries come from and compare the bookings each channel brings in.",
                ],
              ].map(([q, a]) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <section className="wrap area end">
          <h2>
            Let’s talk about <em>your business.</em>
          </h2>
          <p>
            Tell us where you want to go and what’s getting in the way. In 30 minutes on Google Meet, we’ll talk through the systems you need, the investment and whether we’re a fit.
          </p>
          <div className="actions">{button}</div>
        </section>
      </main>
      <footer className="wrap">
        <Logo />
        <a href="/testimonials">Testimonials</a>
        <a href="#top">Back to top</a>
      </footer>
      <div className="wrap" style={{display:"flex",gap:24,flexWrap:"wrap",paddingBottom:36,fontSize:14}}>
        <span style={{width:"100%"}}>The Unlocked Agency · Dallas–Fort Worth, TX · <a href="mailto:info@theunlockedagency.com">info@theunlockedagency.com</a> · <a href="tel:+16822903986">(682) 290-3986</a></span>
        <a href="/book">Book a call</a>
        <a href="/privacy-policy">Privacy Policy</a>
        <a href="/terms">Terms of Service</a>
        <BusinessDisclosure />
      </div>
      {show && <Callback close={() => open(false)} />}
    </div>
  );
}

const examples = [
  { label: "Contractors", work: "Patio cover", numbers: [12500,8100,650], steps: [
    ["Tracked call", "A homeowner sees your Google ad and calls about a patio cover. Call tracking records the source in your CRM."],
    ["Estimate", "Your office schedules a visit and gets a reminder to follow up after the quote goes out."],
    ["Completed job", "Compare the paid invoice with job costs and ad spend to see what you kept."]
  ]},
  { label: "Med spas", work: "Treatment package", numbers: [1200,480,150], steps: [
    ["Consultation request", "A client finds your Instagram ad and requests a skin consultation on your landing page."],
    ["Appointment", "Your CRM records the ad and sends a booking link. Your team can see who still needs a call."],
    ["Treatment revenue", "When the client books a treatment, you can trace the sale back to the ad."]
  ]},
  { label: "Studios", work: "First month of membership", numbers: [195,60,45], steps: [
    ["Trial class", "Someone finds your fitness studio through an ad and signs up for a trial class."],
    ["First visit", "Your booking system sends a reminder. Your team can see who attended and who needs a new time."],
    ["Membership", "When a visitor joins, you can see which campaign brought you a paying member."]
  ]},
  { label: "Other services", work: "Service appointment", numbers: [750,300,110], steps: [
    ["First inquiry", "A future client calls or fills out your form. You see where they came from in your CRM."],
    ["Next step", "Your team sees who needs a call, a proposal or a link to book, all in one place."],
    ["Paying client", "Track which inquiries turned into sales and use that history to plan your next campaign."]
  ]}
];

function ServiceExample() {
  const [selected, select] = useState(0);
  return (
    <section className="wrap area grid handoff example" aria-labelledby="lead-options">
      <div>
        <div className="tag">See how it connects</div>
        <h2 id="lead-options">Which ad landed <em>that job?</em></h2>
        <p>Follow one inquiry through to payment. Choose your industry and try your own numbers.</p>
        <div className="service-switch" role="group" aria-label="Choose a business example">
          {examples.map(({label},index)=><button key={label} type="button" aria-pressed={selected===index} onClick={()=>select(index)}>{label}</button>)}
        </div>
        <JobMath key={selected} example={examples[selected]} />
      </div>
      <div>
        <ol aria-live="polite" aria-atomic="true" className="service-path">
          {examples[selected].steps.map(([title,body],i)=>
            <li key={title}><span aria-hidden="true">0{i+1}</span><div><strong>{title}</strong><p>{body}</p></div></li>
          )}
        </ol>
        <p className="service-invite">Don’t see your industry? <a href="/book">Tell us about your business →</a></p>
      </div>
    </section>
  );
}

function JobMath({example}:{example:typeof examples[number]}) {
  const [values,setValues]=useState(example.numbers.map(String));
  const [paid,costs,ads]=values.map(Number);
  const left=paid-costs-ads;
  const format=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:2});
  return <div className="job-math" role="group" aria-label="Editable job example">
    <div className="ledger-head"><span>Example · {example.work}</span>
      <button type="button" onClick={()=>setValues(example.numbers.map(String))}>Reset</button>
    </div>
    <div className="ledger-inputs">
      {["Collected","Direct costs","Ad cost"].map((label,i)=>
        <label key={label}>{label}<span>$<input aria-label={label+" in dollars"} type="text" inputMode="decimal" autoComplete="off"
          value={values[i]} onChange={e=>{
            const n=e.target.value.replace(/[$,]/g,"");
            if(!/^\d{0,8}(?:\.\d{0,2})?$/.test(n)||n===".")return;
            setValues(values.map((v,j)=>j===i?n:v));
          }}/></span></label>)}
    </div>
    <div className="ledger-total" aria-live="polite"><span>Left before overhead</span><strong>{format.format(left)}</strong></div>
    <small>Use the ad cost per paying customer. These numbers are illustrative.</small>
  </div>
}

function ClientVoices(){
  return <section className="light client-voices" aria-labelledby="client-heading">
    <div className="wrap area">
      <div className="voice-intro">
        <div className="tag">Client stories</div>
        <h2 id="client-heading">Hear it from <em>the owners.</em></h2>
        <a className="link" href="/testimonials">All testimonials →</a>
      </div>
      {[
        ["cta-plumbing-100","CTA Plumbing 100","Plumbing · Idaho"],
        ["aesthetics-barn","The Aesthetics Barn","Medical aesthetics"]
      ].map(([slug,name,field])=>
        <figure key={slug}>
          <video controls playsInline preload="none" width="512" height="910"
            aria-label={name+" testimonial"} poster={"/"+slug+".webp"} src={"/"+slug+".mp4"}
            onPlay={e=>{const current=e.currentTarget;current.closest("section")?.querySelectorAll("video").forEach(video=>{if(video!==current)video.pause()})}}/>
          <figcaption><strong>{name}</strong>{field}</figcaption>
        </figure>)}
    </div>
  </section>
}
