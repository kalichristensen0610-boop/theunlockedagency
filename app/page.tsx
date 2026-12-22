"use client";
import ClosedSales from "./closed-sales";
import BusinessDisclosure from "./business-disclosure";
import { useEffect, useState } from "react";
import { BudgetComparison } from "./budget-comparison";
import { brand as b } from "./brand";
import { Callback } from "./callback";
function Motion() {
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const desktop = matchMedia("(pointer:fine) and (min-width:820px)");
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
        return;
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    schedule();
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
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
          <a href="#lead-options">Job Calculator</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a href="#recent-sales" className="mobileStories">
          Client Wins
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
        </section>
        <section className="track-record" aria-label="Client results and typical launch time">
          <dl className="wrap">
            <div><dt>Contractors served</dt><dd>200+</dd></div>
            <div><dt>Client revenue</dt><dd>$40M+</dd></div>
            <div><dt>Typical launch time</dt><dd>7 days</dd></div>
          </dl>
        </section>
        <ClosedSales />

        <section className="wrap area grid handoff options" aria-labelledby="three-options">
          <div>
            <div className="tag">For contractors &amp; service businesses</div>
            <h2 id="three-options">It used to feel like you had <em>three options.</em></h2>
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
            <p>I grew up in the trades. My family ran contracting businesses, so I’ve always had a soft spot for contractors.</p>
            <p>Ten years ago, I started selling ads at one of the country’s largest marketing companies. Within a year, I was a top rep in my market. But my job ended right where I saw the biggest gaps.</p>
            <h3>What happened after the phone rang?</h3>
            <p>I think in systems. When I opened my own agency, I’d ask owners to walk me through their last lead.</p>
            <ol className="story-questions">
              <li>You miss a call while you’re on a roof. Does your system flag it for a callback?</li>
              <li>You send the estimate. Who follows up, and when?</li>
              <li>If the homeowner goes quiet, do follow-ups go out automatically?</li>
            </ol>
            <p>I’ve seen contractors spend $5,000 on a video because someone told them they needed better content. I’ve seen those videos flop. Sometimes the best thing to film is the answer to a question you get on every estimate. And even the best video won’t follow up on a quote.</p>
            <p>Those conversations shaped what we built. In year one, we helped our clients generate <strong>over $20 million in revenue.</strong></p>
            <h3>Then we put our own money on the line.</h3>
            <p>My husband, Caleb, brought years of sales and contracting experience. We put the same systems to work at <a className="rugged-link" href="https://ruggedamericanexteriors.com/" target="_blank" rel="noopener noreferrer">Rugged American Exteriors<span aria-hidden="true"> ↗</span></a>, our North Texas contracting business, and collected seven figures in our first six months.</p>
            <p>Caleb and I started adding up what we’d have spent if we’d hired an agency to run our ads. Even at $2,500 a month, that’s <strong>$30,000 a year</strong> in retainers alone. After covering the cost of running it ourselves, what could we put back into the business? What could we bring home to our family?</p>
            <blockquote>“What if we built this for other owners and taught them to run it themselves?”</blockquote>
            <p>That’s exactly how <strong>The Unlocked Agency</strong> started. We believe you should hold the keys to your marketing from day one.</p>
            <p>We build the system in your accounts and coach you for 12 weeks. Together, we decide what to film on the job, turn it into an ad and automate follow-up on open estimates. Then we trace paid jobs back to the ads that brought them in.</p>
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
        <a href="/testimonials#share">Client feedback</a>
        <a href="#top">Back to top</a>
      </footer>
      <div className="wrap" style={{display:"flex",gap:24,flexWrap:"wrap",paddingBottom:36,fontSize:14}}>
        <span style={{width:"100%"}}>The Unlocked Agency · Dallas–Fort Worth, TX · <a href="mailto:info@theunlockedagency.com">info@theunlockedagency.com</a> · <a href="tel:+16822903986">(682) 290-3986</a></span>
        <a href="/book">Book a call</a>
        <a href="/schedule">Booking &amp; SMS consent</a>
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
