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
                Whether you’ve never run ads or you’ve been burned before, we help service businesses build a steady flow of qualified, exclusive leads. We build your social media sales funnel in your accounts and teach you to run it in 12 weeks.
              </p>
              <div className="independent">Built for you. Owned by you. No ongoing retainer required.</div>
              <div className="actions">{button}<a className="jump-story" href="#how">How it works <span aria-hidden="true">↓</span></a></div>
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

        <section className="wrap area better" aria-labelledby="different">
          <div className="tag">The Unlocked approach</div>
          <h2 id="different">We do things a little <em>differently.</em></h2>
          <style>{`
            .agency-compare{width:100%;border-collapse:separate;border-spacing:0;table-layout:fixed;margin:32px 0 40px;border:1px solid var(--line-dark);border-radius:16px;overflow:hidden;text-align:left}
            .agency-compare th,.agency-compare td{padding:18px clamp(18px,2.2vw,36px);vertical-align:top}
            .agency-compare th{font:700 clamp(22px,2vw,32px)/1.2 var(--display);letter-spacing:-.035em;background:var(--gray)}
            .agency-compare th:last-child{background:var(--g);color:var(--ink)}
            .agency-compare td{font:400 clamp(16px,1.16vw,19px)/1.5 var(--body);color:#DDDFD8;border-top:1px solid var(--line-dark)}
            .agency-compare td:last-child{background:var(--gray);color:white}
            .agency-compare .compare-line{display:flex;gap:14px;align-items:flex-start}
            .compare-line svg{flex:none;margin-top:3px;color:var(--muted)}
            td:last-child .compare-line svg{color:var(--g)}
            .compare-line b{display:none}
            @media(max-width:740px){
              .agency-compare{display:block;border:none;border-radius:0;margin:24px 0 32px}
              .agency-compare thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
              .agency-compare tbody{display:grid;gap:16px}
              .agency-compare tr{display:block;border:1px solid var(--line-dark);border-radius:16px;overflow:hidden}
              .agency-compare td{display:block;padding:16px;border:0}
              .agency-compare .compare-line{gap:10px}
              .compare-line svg{margin:0}
              .compare-line b{display:block;font:400 12px/20px var(--mono);letter-spacing:.06em;text-transform:uppercase;margin-bottom:4px}
              td:last-child .compare-line b{color:var(--g)}
            }
          `}</style>
          <table className="agency-compare" aria-label="How the Unlocked approach compares with a typical agency">
            <thead><tr><th scope="col">The typical agency</th><th scope="col">The Unlocked way</th></tr></thead>
            <tbody>
              {[
                ["A cookie-cutter website with your logo and phone number swapped in.", "We build your site and landing pages around the jobs you want, with a clear path to request an estimate or book a call."],
                ["The same ads your competitors run, right down to the stock photo.", "We build ads around your actual work, your service area and the questions customers ask before they hire you."],
                ["A report full of clicks and impressions. You’re still wondering if you made any money.", "Follow each lead from the ad to the estimate, the signed job and the revenue it brought in."],
                ["Your web, ads and SEO specialists all have different answers. You’re stuck playing phone tag and managing the whole thing.", "We sit down with your team, agree on where to invest first and put the plan into action together."],
                ["The agency sends you a lead. You’re still chasing missed calls and following up on quotes after dinner.", "We set up your CRM to route leads, reply to missed calls and remind your team when an estimate needs a follow-up."],
                ["Months go by before you know what’s working.", "We typically launch your first ads within seven days. Each week, we review real inquiries with you and adjust the plan."],
                ["A long-term contract. Walk away and you could lose your website, phone numbers or access to your ads.", "You own the accounts from day one. After 12 weeks, run it yourself, hand it to your team or keep us on. No required monthly retainer."]
              ].map(([typical,unlocked])=><tr key={typical}>
                <td><div className="compare-line"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 10h12"/></svg><div><b>The typical agency</b>{typical}</div></div></td>
                <td><div className="compare-line"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 10 5 5 9-10"/></svg><div><b>The Unlocked way</b>{unlocked}</div></div></td>
              </tr>)}
            </tbody>
          </table>
          <p>When the wrong people fill out your form, more leads just mean more calls that go nowhere. Here’s how we help you spend more time with people who are ready to buy.</p>
          <div className="benefits">
            {[
              ["01","Attract the work you want.","We teach you to turn customer questions and your best work into Facebook and Instagram ads. The right clients get to know you and see the value of your work before you talk price."],
              ["02","Qualify leads before you call.","Your landing page asks about the service, location, timing and budget. You set the criteria. Good fits go straight to your team, and people still researching can get answers without taking up a sales slot."],
              ["03","Keep the conversation going.","Your CRM records each inquiry and prompts the next step. Automated reminders and follow-up keep estimates moving while your team builds the relationship and closes the sale."]
            ].map(([n,title,body])=><article key={n}><div className="benefit-head"><span>{n}</span><svg aria-hidden="true" width="43" height="43" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {n==="01"?<><circle cx="22" cy="26" r="18"/><circle cx="22" cy="26" r="10"/><path d="M22 26 42 6M33 6h9v9"/></>:n==="02"?<><path d="M4 7h40L28 25v12l-8 5V25Z"/><path d="m17 14 5 5 9-9"/></>:<><path d="M6 7h30v22H20l-9 8v-8H6Z"/><path d="M42 16v21h-5v6l-8-6h-7M13 16h16m-16 6h10"/></>}</svg></div><h3>{title}</h3><p>{body}</p></article>)}
          </div>
          <p className="exclusive"><strong>Every inquiry is yours.</strong> Prospects contact you directly. We never broker, share or resell your leads.</p>
        </section>
        <section className="light" id="how">
          <div className="area wrap grid">
            <div>
              <div className="tag">Your guided 12-week program</div>
              <h2>We build it with you. <em>Then we hand you the keys.</em></h2>
              <p>We get to know every business owner we work with. We want to know how you run things today and what you want a Tuesday morning to look like a year from now.</p>
              <p>Take two concrete companies. One owner wants enough work to hire a second crew. The other has two crews booked solid and wants to quit chasing estimates at 9 p.m.</p>
              <p><strong>Same trade. Two very different game plans.</strong></p>
              <p>That’s where business consulting comes in. We sit down with you and your team, walk through a job from the first call to the final payment and look at which jobs actually make you money.</p>
              <p><strong>So where should your next marketing dollar go?</strong></p>
              <p>That’s a question too many agencies leave you to figure out. We look at your SEO, ads, content and sales process together. Maybe you need to show up in more local searches. Maybe you’ve got plenty of leads and nobody has time to follow up.</p>
              <p>We lay out what to fix first, where to invest and what can wait. Then we build the tracking, workflows and automations to support that plan in accounts you own. Each week, we coach you and your team through it on a 30-minute call.</p>
              <div className="actions">{button}</div>
            </div>
            <div className="steps">
              {[
                [
                  "Week 1 // Launch together",
                  "We map out who handles each lead, build your landing pages and connect your CRM and call tracking. We set up automations like missed-call replies or estimate assignments, then launch your first ads together, typically within seven days.",
                ],
                [
                  "Weeks 2–11 // Work side by side",
                  "We review real leads with your team, from first click to paid invoice. If estimates are sitting unanswered, we look at why, agree on who follows up and adjust the reminders. You learn which ads bring qualified inquiries and when to change your offer or budget.",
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
            <style>{`
              #about .story-text{min-width:0}
              #about .story-text blockquote{font:700 clamp(24px,2.15vw,36px)/1.15 var(--display);letter-spacing:-.035em;margin:28px 0}
              #about .story-text h3{margin:40px 0 16px}
              #about .story-text p+p{margin-top:16px}
              #about .story-checks{list-style:none;padding:0;margin:16px 0 28px;border-top:1px solid var(--line-dark)}
              #about .story-checks li{display:flex;align-items:baseline;gap:14px;padding:12px 0;border-bottom:1px solid var(--line-dark);font-size:17px;line-height:1.5}
              #about .story-checks li:before{content:"";flex:none;width:16px;height:4px;background:var(--g);transform:translateY(-3px)}
              #about .six-agencies{margin:28px 0 20px;padding:22px;background:var(--gray);border:1px solid var(--line-dark);border-radius:16px}
              #about .six-agencies q{display:block;font:700 clamp(25px,2.3vw,38px)/1.15 var(--display);letter-spacing:-.04em}
              #about .six-bars{display:flex;gap:6px;margin:18px 0 10px}
              #about .six-bars i{flex:1;height:10px;background:var(--g);border-radius:2px}
              #about .six-bars i:last-child{background:transparent;border:2px solid var(--g)}
              #about .six-agencies figcaption{font:400 13px/1.5 var(--mono);color:var(--g)}
              #about .rugged-result{margin:24px 0;padding:20px 24px;border-radius:16px;background:var(--g);color:var(--ink);font:600 18px/1.35 var(--display)}
              #about .rugged-result strong{display:block;font:700 clamp(36px,3.8vw,60px)/1.1 var(--display);letter-spacing:-.055em}
            `}</style>
            <p>I grew up sitting on tailgates shooting the shit with contractors. If I wasn’t there, I was probably in somebody’s service or sales office talking their ear off.</p>
            <p>That’s what I love about the trades. A lot of times, I knew the whole family behind the name on the side of the truck.</p>
            <p>So when I took a job selling ads for a big digital marketing company, you can probably guess who my favorite clients were.</p>
            <p>I went from sales rep to national sales trainer pretty quickly. And there was one question I couldn’t shake.</p>
            <blockquote>Before I sit across from you and ask you to spend more on ads, shouldn’t I be able to show you what the last round brought in?</blockquote>
            <p>I could tell you how many times the phone rang. What I wanted to know was…</p>
            <ul className="story-checks">
              <li>How many of those calls turned into estimates?</li>
              <li>Which jobs did you actually land?</li>
              <li>After you paid your crew and covered your costs, what did you keep?</li>
            </ul>
            <p>Then I’d sit down with a business owner and hear this.</p>
            <figure className="six-agencies">
              <q>You’re my sixth one.</q>
              <div className="six-bars" aria-hidden="true"><i/><i/><i/><i/><i/><i/></div>
              <figcaption>One business. Six marketing companies.</figcaption>
            </figure>
            <p>Six. And for some of these guys, the minute they stopped paying, their website went away. Now they had to rebuild it, figure out which phone numbers they could keep and get everything hooked back up. Again.</p>
            <p>They’d been paying for years, only to find out they were essentially renting the whole thing.</p>
            <p>What got me was how normal that was in our industry. And here I was teaching the next rep how to walk in and ask for more of that family’s money.</p>
            <p>I couldn’t stand behind it anymore. So in 2025, I left and opened my own agency.</p>
            <h3>I started asking a lot more questions.</h3>
            <p>Who picks up when you’re on a job? Who sends the estimate? And when a homeowner says, “Let me talk to my husband and get back to you,” does anybody ever call them back?</p>
            <p>I spent the next year working with owners and their teams to get those pieces in place before we paid for more leads.</p>
            <h3>Then Caleb and I decided to try it ourselves.</h3>
            <p>My husband had years of experience in sales and contracting. I’d been building these systems for my clients. And I thought, <em>What the hell, why don’t we start our own construction company?</em></p>
            <p>So we started <a className="rugged-link" href="https://ruggedamericanexteriors.com/" target="_blank" rel="noopener noreferrer">Rugged American Exteriors</a> right here in North Texas. We took what I’d built for my clients and made it fit the way Caleb quoted, sold and scheduled jobs.</p>
            <div className="rugged-result">We grew Rugged to <strong>seven figures</strong> in our first six months.</div>
            <p>Once we had the foundation in place, running our own marketing was surprisingly simple. That changed how I ran my agency.</p>
            <p>I started helping my existing clients take ownership of their marketing systems. That’s how The Unlocked Agency came to be.</p>
            <p>We work alongside you and your team to learn how you run jobs, where things get stuck and what needs to change as you grow.</p>
            <blockquote>Ready to run it without us? I’ll be the first one cheering you on.</blockquote>
            <p>Want to keep working together? <em>Let’s go.</em></p>
            <div className="actions">{button}</div>
          </div>
        </section>
        <BudgetComparison />
        <section className="wrap partner" aria-labelledby="partnership"><div><div className="tag">After week 12</div><h2 id="partnership">Keep the keys. <em>Choose the support.</em></h2></div>
        <div><p>Run everything yourself, train someone on your team or keep working with us. You don’t owe us a retainer to keep what we built.</p>
        <p>For ongoing partnerships, we offer performance-based pricing through revenue sharing. We agree up front on which sales count, how we track them and what percentage we earn. Our compensation grows with the revenue we help generate.</p>
        <div className="actions">{button}</div></div></section>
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
                  "We work best with contractors and service business owners who are already booking work, have a budget for growth and want to learn how to run their marketing. You or someone on your team should be able to join us for 30 minutes each week.",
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


