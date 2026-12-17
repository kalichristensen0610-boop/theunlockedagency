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
      Book a Strategy Call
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
              <div className="tag">For service-based businesses</div>
              <h1>
                <span>Stop renting leads.</span>
                <span><em>Own the system.</em></span>
              </h1>
              <p>
                We build your lead generation system in accounts you own from day one.
                Your first campaign typically goes live within a week. Over
                12 weeks, we coach you to manage it in about 30 minutes a week.
              </p>
              <div className="independent">No required retainer. No shared leads.</div>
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
        <section className="track-record" aria-label="Contractor results and typical launch time">
          <dl className="wrap">
            <div><dt>Contractors served</dt><dd>200+</dd></div>
            <div><dt>In booked jobs</dt><dd>$40M</dd></div>
            <div><dt>Typical launch time</dt><dd>7 days</dd></div>
          </dl>
        </section>
        <div className="strip">
          <div className="trade-caption">For service-based pros with work worth showing off</div>
          <div className="belt">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} aria-hidden={i !== 0}>
                {[
                  "Med spas", "Aesthetics", "General contractors", "House cleaning", "Carpet cleaning",
                  "Power washing", "Photography", "Remodeling", "Kitchens & baths", "Basements", "Roofing",
                  "Decks & fences", "Painting", "Landscaping", "Concrete & coatings",
                  "Windows & doors", "Siding", "Gutters", "Electrical",
                  "HVAC", "Plumbing", "Pools", "Exterior cleaning", "And more",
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

        <section
          className="wrap area grid handoff"
          aria-labelledby="lead-options"
        >
          <div>
            <div className="tag">The anti-agency agency</div>
            <h2 id="lead-options">
              You used to have <em>three options.</em>
            </h2>
          </div>
          <div className="choices">
            <p><strong>Hire an agency.</strong> You get an experienced team, but ongoing management can cost $2,000–$5,000 a month before ad spend.</p>
            <p><strong>Figure it out yourself.</strong> You spend evenings learning how to run ads, track calls and connect everything to your CRM.</p>
            <p><strong>Buy a course.</strong> You could spend 40 hours learning how to run ads and still have to build the whole system yourself.</p>
          </div>
        </section>
        <section className="light" id="how">
          <div className="area wrap grid">
            <div>
              <div className="tag">12 weeks · Build &amp; Handoff</div>
              <h2>
                You get the keys <em>on day one.</em>
              </h2>
              <p>
                We offer a fourth option. We build the system in your accounts and teach your team to
                run it using your own campaigns. You have admin access from
                the start and can see exactly where your budget goes.
              </p>
              <div className="actions">{button}</div>
            </div>
            <div className="steps">
              {[
                [
                  "Week 1 // Build & launch",
                  "We start with the services you want to book more often. Your customers, location and budget guide how we split your ad spend between Facebook, Google Search and, where eligible, Google Local Services Ads.",
                  "We build ads and landing pages for those services, set up call tracking numbers and test every form and phone line. You can see which campaign brought in each lead in your existing CRM or one we set up for you.",
                  "When someone requests a quote or consultation and opts in to texts, they get an immediate reply. If they don’t reply, a drip campaign follows up by text and email. We also help set up your Google Business Profile, automated review requests and AI-assisted replies.",
                ],
                [
                  "Weeks 2–11 // Coaching",
                  "Once a week, we spend 30 minutes one-on-one with you, your office manager or whoever will run the system. Together, we trace jobs and appointments back to the ads that brought them in and see which inquiries still need follow-up. When something needs to change, we show you how to edit an ad, adjust your budget or update a landing page.",
                ],
                [
                  "Week 12 // Handoff",
                  "Your team leads the weekly review. We’re there to answer questions. You leave with a written guide to running your campaigns and follow-up. From here, you can run everything in-house or keep us on for coaching or management. There’s no required retainer.",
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
        <BudgetComparison />
        <section className="light" aria-labelledby="retainer">
          <div className="wrap area grid budget handoff">
            <div>
              <div className="tag">After week 12</div>
              <h2 id="retainer">Your system. <em>Your call.</em></h2>
              <p>
                If your team is ready to take over, there’s no retainer to
                keep paying. Some owners prefer working with us long term
                because it makes more sense than hiring a full-time marketer.
              </p>
              <p>
                Either way, your team keeps the same access to your accounts,
                leads, automations and campaign history it had from the start.
              </p>
              <div className="actions">{button}</div>
            </div>
            <JobFeed />
          </div>
        </section>
        <section className="wrap area grid story">
          <div className={b.portrait ? "photo owners" : "photo"}>
            <img
              loading="lazy"
              src={b.portrait || b.trades}
              alt={b.portrait ? b.founders : "Illustration of contractors working in the trades"}
            />
          </div>
          <div>
            <div className="tag">Meet the owners</div>
            <h2>Kali &amp; Caleb <em>Christensen</em></h2>
            <p>
              Within my first year at one of the country’s largest marketing
              companies, I became the top sales rep in my market. I loved
              working with contractors. But too often, what we delivered
              fell short of what I’d promised them.
            </p>
            <p>
              I was the one who’d asked them to trust me with thousands of
              dollars. When all I could show them was a report full of clicks,
              I felt like I’d let them down.
            </p>
            <p>
              So I opened my own agency and asked contractors to show me
              where they were losing work. Was it the time it took to return
              a call? An estimate nobody followed up on? Their answers shaped
              what we built. In our first year,
              we helped businesses generate over $20 million in revenue.
            </p>
            <p>
              My husband, Caleb, brought years of sales and contracting
              experience. Together we built <strong>Rugged American Exteriors</strong>
              {" "}in North Texas and collected seven figures in six months.
            </p>
            <p>
              Building a business we could run on our own terms changed
              our family’s life. We started {b.name} to help other families
              do the same. If you choose to keep
              working with us, we want it to be because we’ve earned it.
            </p>
            <p>— {b.founders}, Founders</p>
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
                  "Is this a traditional marketing agency?",
                  "We’re an agency that teaches you how to run your own marketing. We build in your ad account and CRM, explain the decisions as we go and coach you for 12 weeks. We never sell or share your leads.",
                ],
                [
                  "Do I have to wait 12 weeks to get access?",
                  "No. You control your accounts from the day we start. You can review spending, see every lead and make changes throughout the build. Week 12 is when you take over the routine. You already have the keys.",
                ],
                [
                  "Do I have to keep paying you after week 12?",
                  "No. There’s no required retainer after week 12. You can run the system yourself or choose a longer-term partnership for guidance or campaign management. You keep control either way.",
                ],
                [
                  "Is my business a fit?",
                  "We work with service-based businesses across industries. Whether you run a med spa, offer aesthetics treatments, photograph weddings or own a contracting business, we build around the way your clients book consultations, appointments, sessions or estimates.",
                ],
                [
                  "How soon can we launch?",
                  "A typical first campaign goes live within seven days of receiving account access, project photos and offer details. A new website, custom integrations or platform approvals can take longer.",
                ],
                [
                  "How much time should I set aside?",
                  "During weeks 2–11, we meet one-on-one for 30 minutes each week. After handoff, plan on about 30 minutes a week to review lead quality, compare bookings and adjust your ads. Calling customers, preparing estimates and creating new campaigns take additional time.",
                ],
                [
                  "What will I pay for?",
                  "We quote the 12-week build and coaching program based on your existing setup. You pay for ad spend, hosting and software separately. Those costs continue as long as you use the services.",
                ],
                [
                  "Can I see results from businesses like mine?",
                  "Yes. Tell us what services you offer and we’ll share relevant examples on the call. Your results depend on your market, budget and follow-up.",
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
            What would you like to <em>book more of?</em>
          </h2>
          <p>
            On your strategy call, we’ll choose a service to promote, outline
            a campaign for your area and map out how to follow up. The plan
            is yours whether you hire us or run it yourself.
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
        <a href="/book">Book your strategy call</a>
        <a href="/privacy-policy">Privacy Policy</a>
        <a href="/terms">Terms of Service</a>
        <BusinessDisclosure />
      </div>
      {show && <Callback close={() => open(false)} />}
    </div>
  );
}

const projectIdeas = [
  ["Concrete driveway", "Fort Worth, TX", "Facebook", 11900],
  ["Kitchen remodel", "Boise, ID", "Google Search", 38400],
  ["Cedar fence", "Arlington, TX", "Instagram", 7650],
  ["Roof replacement", "Frisco, TX", "Google Search", 18200],
  ["Patio cover", "Burleson, TX", "Facebook", 14600],
  ["Bathroom remodel", "Meridian, ID", "Instagram", 21500],
] as const;

function JobFeed() {
  const [start, setStart] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const update = () => setPlaying(motion.matches);
    update();
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setStart(i => (i + projectIdeas.length - 1) % projectIdeas.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [playing]);
  return (
    <aside className="jobfeed" aria-label="What could you book next?">
      <div className="tag">$40M in booked jobs</div>
      <h3>What could you book next? <span aria-hidden="true">🔥</span></h3>
      <ul aria-live={playing ? "off" : "polite"}>
        {[0, 1, 2].map(offset => {
          const [job, city, source, amount] = projectIdeas[(start + offset) % projectIdeas.length];
          return (
            <li key={job}>
              <div><strong>{job}</strong><small>{city} · {source} ad</small></div>
              <span>${amount.toLocaleString("en-US")}</span>
            </li>
          );
        })}
      </ul>
      <div className="feed-controls">
        <button onClick={() => setPlaying(!playing)}>{playing ? "Pause" : "Play"} feed</button>
        <button onClick={() => {
          setPlaying(false);
          setStart((start + projectIdeas.length - 1) % projectIdeas.length);
        }}>Next project →</button>
      </div>
    </aside>
  );
}
