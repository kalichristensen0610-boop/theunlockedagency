"use client";
import ClosedSales from "./closed-sales";
import BusinessDisclosure from "./business-disclosure";
import { useEffect } from "react";
import ClientVoices from "./client-voices";
import { BudgetComparison } from "./budget-comparison";
import { brand as b } from "./brand";
import { CalendarSection } from "./book/scheduler";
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
  const book = () => document.getElementById("strategy-call")?.scrollIntoView({behavior:"instant",block:"start"});
  const button = (
    <button className="cta book" onClick={book}>
      Book a Discovery Call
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
          <a href="#client-voices">Client Stories</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a href="#recent-sales" className="mobileStories">
          Client Wins
        </a>
        <button className="member" onClick={book}>
          Book a Discovery Call
        </button>
      </header>
      <main id="main">
        <section className="hero own-hero">
          <div className="wrap">
            <div className="copy">
              <div className="tag">The anti-agency agency</div>
              <h1>
                <span>Own your</span>
                <span><em>systems.</em></span>
              </h1>
              <p>
                Whether you’re booking consultations at a med spa or quoting a kitchen remodel, you want to know which ads bring in paying customers. We build your website, ads and follow-up system in your accounts, then teach your team to run it in 12 weeks.
              </p>
              <div className="independent">No ongoing retainer required.</div>
              <div className="actions">{button}<a className="jump-story" href="#how">How it works <span aria-hidden="true">↓</span></a></div>
            </div>
          </div>
        </section>
        <section className="track-record" aria-label="Client results and typical launch time">
          <dl className="wrap">
            <div><dt>Service businesses served</dt><dd>55+</dd></div>
            <div><dt>Client revenue</dt><dd>$6M</dd></div>
            <div><dt>Typical launch time</dt><dd>7 days</dd></div>
          </dl>
        </section>
        <ClosedSales />

        <section className="compare-surface" aria-labelledby="different">
          <div className="wrap area better">
          <div className="tag">The Unlocked approach</div>
          <h2 id="different">We do things a little <em>differently.</em></h2>
          <style>{`
            #main .area,#main .voices{padding-block:clamp(48px,5.25vw,88px)}
            #main .compare-surface,#main .drawing.spend,#main #faq{background:#fff;color:var(--ink)}
            #main .compare-surface em,#main .compare-surface .tag:before,#main .spend em,#main .spend .tag:before{color:var(--olive)}
            #main .better,#main #about{border:0}
            #main .better h2{max-width:none;margin-bottom:28px}
            #main .track-record dt{font-size:clamp(11px,1vw,14px);line-height:1.35;letter-spacing:.04em}
            #main .wins-book p{font:600 clamp(19px,1.6vw,26px)/1.25 var(--display)}
            #main .wins-book .cta span{color:inherit}
            #main .steps h3{font-size:clamp(24px,2.15vw,36px);margin:20px 0 12px}
            #main .steps article{padding-bottom:24px}
            #main #how h2,#main #faq h2,#main #about h2,#main .spend h2{font-size:clamp(36px,4vw,68px);margin:16px 0 24px}
            #main #about{align-items:center}
            #main #about .owner-portrait{position:static}
            #main #about .story-text p+p{margin-top:18px}
            #main .voices{border-top:1px solid var(--line-dark)}
            #main .voices .link{color:var(--g)}
            #main .fee-chart{background:var(--paper);border-color:var(--line-light);color:var(--ink)}
            #main .fee-chart :is(.fee-legend,.graph-note){color:#555753;border-color:var(--line-light)}
            #main .fee-item strong{color:var(--olive)}
            #main .fee-item div{background:var(--line-light)}
            #main .fee-item i{background:var(--olive)}
            #main .spend .grid{align-items:center}
            #main #faq summary:hover{color:var(--olive)}
            .agency-compare{width:100%;border-collapse:separate;border-spacing:0;table-layout:fixed;margin:24px 0 0;border:1px solid var(--line-light);border-radius:16px;overflow:hidden;text-align:left}
            .agency-compare th,.agency-compare td{padding:16px clamp(16px,2vw,32px);vertical-align:top}
            .agency-compare th{font:700 clamp(22px,2vw,32px)/1.2 var(--display);letter-spacing:-.035em;background:var(--paper)}
            .agency-compare th:last-child{background:var(--g)}
            .agency-compare td{font:400 clamp(16px,1.1vw,18px)/1.5 var(--body);color:#555753;border-top:1px solid var(--line-light)}
            .agency-compare td:last-child{background:color-mix(in srgb,var(--g) 10%,white);color:var(--ink)}
            .agency-compare .compare-line{display:flex;gap:14px;align-items:flex-start}
            .compare-line svg{flex:none;margin-top:3px;color:var(--muted)}
            td:last-child .compare-line svg{color:var(--olive)}
            .compare-line b{display:none}
            @media(max-width:740px){
              .agency-compare{display:block;border:none;border-radius:0;margin:24px 0 32px}
              .agency-compare thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
              .agency-compare tbody{display:grid;gap:16px}
              .agency-compare tr{display:block;border:1px solid var(--line-light);border-radius:16px;overflow:hidden}
              .agency-compare td{display:block;padding:16px;border:0}
              .agency-compare .compare-line{gap:10px}
              .compare-line svg{margin:0}
              .compare-line b{display:block;font:400 12px/20px var(--mono);letter-spacing:.06em;text-transform:uppercase;margin-bottom:4px}
              td:last-child .compare-line b{color:var(--olive)}
            }
          `}</style>
          <table className="agency-compare" aria-label="How the Unlocked approach compares with a typical agency">
            <thead><tr><th scope="col">The typical agency</th><th scope="col">The Unlocked way</th></tr></thead>
            <tbody>
              {[
                ["A template with your logo swapped in.", "A custom site and landing pages built to turn visits into bookings or estimate requests."],
                ["The same stock photos and ads as everyone else.", "Ads built around your work, your market and the questions your customers ask."],
                ["Reports full of clicks and impressions.", "Track which ads lead to appointments, signed work and revenue."],
                ["You’re stuck coordinating the website, SEO and ads teams.", "One team works with yours to decide where your next dollar will do the most good."],
                ["Leads land in your inbox. Follow-up falls on you.", "Your CRM routes inquiries, sends reminders and flags people who need a call."],
                ["Months of waiting for an update.", "Weekly reviews of what’s working, what’s getting missed and what to change."],
                ["Leaving a contract can mean losing your website or ad history.", "You control your accounts from day one, even if you switch providers."]
              ].map(([typical,unlocked])=><tr key={typical}>
                <td><div className="compare-line"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 10h12"/></svg><div><b>The typical agency</b>{typical}</div></div></td>
                <td><div className="compare-line"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 10 5 5 9-10"/></svg><div><b>The Unlocked way</b>{unlocked}</div></div></td>
              </tr>)}
            </tbody>
          </table>
          </div>
        </section>
        <section className="light" id="how">
          <div className="area wrap grid">
            <div>
              <div className="tag">Your guided 12-week program</div>
              <h2>Where do you see <em>your business going?</em></h2>
              <p>Maybe referrals keep you busy today, but you’re ready to add a second crew or bring on another provider. How many new customers would you need to keep them busy, too? And who’s going to handle those calls as you grow?</p>
              <p>That’s where business consulting comes in. We sit down with you and your team and ask you to walk us through the last customer you booked. What worked? Where did you have to step in? Who do you want handling that part a year from now?</p>
              <p><strong>Then we map out how you want new customers to come in alongside your referrals.</strong></p>
              <p>We look at your SEO, ads and content to decide where to invest. Together, we plan what happens after someone clicks, calls or gets your name from a friend.</p>
              <div className="actions">{button}</div>
            </div>
            <div className="steps">
              {[
                [
                  "Week 1 // Launch together",
                  "Should a med spa referral go straight to your calendar? Should someone who clicks a remodeling ad land on a project page and request a call? We build the pages, connect your CRM and set up call tracking so each inquiry reaches the right person.",
                ],
                [
                  "Weeks 2–11 // Work side by side",
                  "Who makes the first call? What should that conversation sound like? If someone asks for a quote and goes quiet, when do you want to follow up? In weekly 30-minute coaching calls, we review real leads and fine-tune the timing, messages and reminders with your team.",
                ],
                [
                  "Week 12 // Take the lead",
                  "You run the review. You can see which referrals and campaigns turned into paying customers. Your team leaves with a written plan for who handles each step and how to adjust it as you grow.",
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

        <div id="partnership"><BudgetComparison /></div>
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
            <p>I grew up sitting on tailgates shooting the shit with contractors. Half the time, I knew the whole family behind the name on the truck. Years later, selling ads, I’d sit across from an owner who’d tell me, “You’re my sixth agency.” I’d say, <em>“Well, I’ll do my best to be your last.”</em> And I meant it. I’d leave with a dozen ideas for their business, but as their sales rep, I had so little say in what happened next. Even a simple change could mean sending them through a corporate phone tree.</p>
            <p>By the time I became a national sales trainer, I knew what I wanted to do differently. Instead of giving every owner the same playbook, I wanted to learn how their team worked and build a plan with them. So in 2025, I opened my own agency. Then Caleb and I paired his contracting experience with the marketing systems I’d built for my clients and started <a className="rugged-link" href="https://ruggedamericanexteriors.com/" target="_blank" rel="noopener noreferrer">Rugged American Exteriors</a> here in North Texas. We grew it to <strong>seven figures in our first six months.</strong> What surprised me was how manageable the marketing became once we had the right systems in place.</p>
            <p><strong>Hiring an agency is a lot like hiring someone for your team.</strong> If you’re booked solid and don’t have anyone in-house to run marketing, a long-term partner can be a great hire. Maybe you’d rather train someone on your team. Maybe you like keeping things small and want to run it yourself. That’s why we built The Unlocked Agency. You own the systems and know how they work. <em>If you keep us on for years, I want it to be because the work we do for you is worth what you pay us.</em></p>
            <div className="actions">{button}</div>
          </div>
        </section>
        <ClientVoices />
        <section className="light" id="faq">
          <div className="wrap grid area">
            <h2>
              What business owners <em>ask us most.</em>
            </h2>
            <div>
              {[
                [
                  "Is my business a good fit?",
                  "We work with service businesses, including med spas, studios, home service companies and contractors. You’ll get the most out of the program if you’re already booking clients, have a marketing budget and can join a weekly coaching call.",
                ],
                [
                  "What do I keep after 12 weeks?",
                  "You keep your website, landing pages, ad accounts, contacts, campaign history, automations and written playbook. Your team has admin access from day one. You can change an offer or launch a campaign without asking us for permission.",
                ],
                [
                  "Are my leads exclusive to my business?",
                  "Yes. Your ads bring people directly to your business. We never sell the same inquiry to another provider. Prospects are still free to compare quotes on their own.",
                ],
                [
                  "What happens on the discovery call?",
                  "You’ll meet the team you’d work with. We’ll talk about where you want to take your business, what we’d build together and the time and budget involved. Then we’ll decide together whether the 12-week program makes sense.",
                ],
                [
                  "What happens if my team misses a call?",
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
                  "No. We quote the build and training together. You’ll still budget for ads, software and hosting. If you want ongoing help after week 12, we offer revenue sharing. We agree up front on which sales count, how we track them and what percentage we earn.",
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
        <CalendarSection onHome/>
      </main>
      <footer className="wrap">
        <Logo />
        <a href="/testimonials#share">Share your experience</a>
        <a href="#top">Back to top</a>
      </footer>
      <div className="wrap" style={{display:"flex",gap:24,flexWrap:"wrap",paddingBottom:36,fontSize:14}}>
        <span style={{width:"100%"}}>The Unlocked Agency · Dallas–Fort Worth, TX · <a href="mailto:info@theunlockedagency.com">info@theunlockedagency.com</a> · <a href="tel:+16822903986">(682) 290-3986</a></span>
        <a href="#strategy-call">Book a Discovery Call</a>
        <a href="/schedule">Booking &amp; SMS consent</a>
        <a href="/privacy-policy">Privacy Policy</a>
        <a href="/terms">Terms of Service</a>
        <BusinessDisclosure />
      </div>

    </div>
  );
}


