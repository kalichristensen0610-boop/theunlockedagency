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
          <a href="/testimonials">Testimonials</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a href="/testimonials" className="mobileStories">
          Testimonials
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
                We build marketing systems for contractors and service-based businesses. In 30 minutes a week for 12 weeks, we coach you on running your ads and tracking which jobs pay off.
              </p>
              <div className="independent">You own the accounts. No required retainer.</div>
              <div className="actions">{button}</div>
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

        <section className="wrap area grid handoff" aria-labelledby="three-options">
          <div>
            <div className="tag">Getting more work</div>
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
              <p>Our team handles the setup in accounts you own. Set aside 30 minutes a week to work with us face-to-face on your actual ads, bookings and profit.</p>
              <div className="actions">{button}</div>
            </div>
            <div className="steps">
              {[
                [
                  "Week 1 // Launch together",
                  "We connect your website, landing pages, call tracking and automated follow-up to your CRM. We launch your first ads together, typically within seven days.",
                ],
                [
                  "Weeks 2–11 // Work side by side",
                  "We follow a lead from the first call to a paid invoice, subtract ad spend and job costs, then adjust your ads and budget together.",
                ],
                [
                  "Week 12 // Take the lead",
                  "You run the review. You know how to change an ad, follow up with leads and decide where to spend your next dollar. You keep the playbook and all your accounts.",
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
        <BudgetComparison />
        <section className="wrap area grid story">
          <div className={b.portrait ? "photo owners" : "photo"}>
            <img
              loading="lazy"
              src={b.portrait || b.trades}
              alt={b.portrait ? b.founders : "Illustration of contractors working in the trades"}
            />
          </div>
          <div>
            <div className="tag">Our team</div>
            <h2>Why we built <em>The Unlocked Agency.</em></h2>
            <p>We run a service business here in North Texas, too. When the phone rings, we want to know which ad brought in the call, who followed up and what we made on the job.</p>
            <p>We built this agency so you can answer those questions yourself. Want us to keep managing your ads because your calendar is full? We’d love to. Want to take it from here? That’s what we trained you for.</p>
            <div className="actions"><a className="story-link" href="/testimonials">Hear from business owners →</a></div>
          </div>
        </section>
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
                  "What happens on the first call?",
                  "You’ll meet the team you’d work with. We’ll talk about where you want to take your business, what we’d build together and the time and budget involved. Then we’ll decide together whether the 12-week program makes sense.",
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
            Where do you want to take it, and what systems will you need to get there?
            Meet our team face-to-face on Google Meet for 30 minutes. We’ll talk through the investment and decide together if our 12-week program fits.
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
  { label: "Contractors", steps: [
    ["Tracked call", "A homeowner calls about a patio from a Google ad. Call tracking records the source in your CRM."],
    ["Estimate", "Your office schedules a visit and gets a reminder to follow up after the quote goes out."],
    ["Completed job", "Compare the paid invoice with job costs and ad spend to see what you kept."]
  ]},
  { label: "Med spas", steps: [
    ["Consultation request", "A client finds your Instagram ad and requests a skin consultation on your landing page."],
    ["Appointment", "Your CRM records the ad and sends a booking link. Your team can see who still needs a call."],
    ["Treatment revenue", "When the client books a treatment, you can trace the sale back to the ad."]
  ]},
  { label: "Studios", steps: [
    ["Trial class", "Someone finds your fitness studio through an ad and signs up for a trial class."],
    ["First visit", "Your booking system sends a reminder. Your team can see who attended and who needs a new time."],
    ["Membership", "When a visitor joins, you can see which campaign brought you a paying member."]
  ]},
  { label: "Other services", steps: [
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
        <p>Pick a business to follow a lead from the first click to a sale. We tailor the steps to the way you work.</p>
        <div className="service-switch" role="group" aria-label="Choose a business example">
          {examples.map(({label},index)=><button key={label} type="button" aria-pressed={selected===index} onClick={()=>select(index)}>{label}</button>)}
        </div>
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
