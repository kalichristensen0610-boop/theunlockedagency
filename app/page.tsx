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
              <p>Take two concrete companies on the same street. At one, the owner answers calls between pours, runs estimates and follows up at night. At the other, the office books appointments and three estimators split the work.</p>
              <p><strong>Same trade. Completely different workday.</strong> Why would we copy and paste the same system into both?</p>
              <p>That’s where business consulting comes in. We sit down with you and the people doing the work. Walk us through what happens when the phone rings. Who takes it from there? Where do things get held up? What would you like to get off your plate as you grow?</p>
              <p>You own your accounts from day one. We recommend changes, build workflows around your team and coach you through them on a 30-minute call each week.</p>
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
            <p>I grew up sitting on tailgates shooting the shit with contractors. If I wasn’t there, I was probably in somebody’s service or sales office talking their ear off.</p>
            <p>I’ve always loved the trades. A lot of the time, I knew the whole family behind the name on the side of the truck. So years later, when I went to work selling advertising for a large digital marketing company, you can probably guess who I spent most of my time with.</p>
            <p>I loved sales, and I was good at it. The sales process I developed as a rep helped me move up quickly to national sales trainer. But there was one question I couldn’t shake.</p>
            <blockquote style={{fontFamily:"var(--display)",fontStyle:"normal",fontWeight:700}}>If I’m going to sit across from you and ask you to spend more money, shouldn’t I be able to show you what the money you’ve already spent did for your business?</blockquote>
            <p>I could tell you how many calls your ads generated. How many turned into estimates? Which jobs did you win? And after labor, materials and overhead, did it make sense to go spend more money getting those same kinds of jobs?</p>
            <p>Then there were the owners who’d sit across from me and say, <em>“You’re my sixth one.”</em></p>
            <p>Six. Can you imagine trying to run a business and having to go through six different marketing companies?</p>
            <p>And for some of them, switching meant losing the website they’d been paying for every month. Now they had to get a new site built, sort out which phone numbers they could keep and get everything connected again. All while trying to keep their crews busy.</p>
            <p>They’d spent years paying for the systems their business ran on, only to find out they’d essentially been renting them.</p>
            <p>What bothered me most was how normal that had become in our industry. And here I was, training salespeople all over the country to walk in and ask for more of that family’s money.</p>
            <p>I couldn’t keep teaching a process I didn’t fully stand behind. So in 2025, I left and opened my own agency.</p>
            <p>Over the next year, I got a lot more involved in how my clients ran their businesses. Before we spent money driving calls, I wanted to know who answered the phone, how estimates got scheduled and what happened when a homeowner said, “Let me talk to my husband and get back to you.”</p>
            <h3>Then Caleb and I decided to build a business of our own.</h3>
            <p>My husband had spent years in sales and contracting. I’d been building marketing systems for other people’s companies. At some point I thought, <em>What the hell, why don’t we take everything we know and see what we can do with it?</em></p>
            <p>That’s how we started <a className="rugged-link" href="https://ruggedamericanexteriors.com/" target="_blank" rel="noopener noreferrer">Rugged American Exteriors</a> here in North Texas. We took the same process I’d been using with my clients, built it around the way Caleb sold jobs, and grew Rugged to seven figures in our first six months.</p>
            <p>But here’s the part that changed how I run my agency.</p>
            <p>When we had a pile of estimates out and very few coming back signed, we could see exactly where things were slowing down. Before spending another dollar on leads, we could pull up the outstanding quotes, see who needed a call and adjust our follow-up.</p>
            <p>The hard part was building the foundation. Once we had it, figuring out which ads were bringing us profitable jobs, adjusting a budget or changing when a follow-up went out was actually pretty easy.</p>
            <blockquote style={{fontFamily:"var(--display)",fontStyle:"normal",fontWeight:700}}>I kept thinking, imagine if Caleb and I had to pay somebody thousands of dollars a month on top of our ad spend to do what we’re doing right now.</blockquote>
            <p>And mind you, <strong>I was the one charging a monthly retainer.</strong></p>
            <p>That made me take a hard look at what my clients really needed from me. Some wanted me to run everything. Others wanted someone to build it right, sit down with their team and teach them what to look for. After that, they mostly wanted somebody they could call when they had a question.</p>
            <h3>Why was an ongoing retainer the price of getting started?</h3>
            <p>We trusted these owners to price jobs, manage crews and make payroll, but somehow we’d made adjusting an ad budget feel like a trade secret.</p>
            <p>That’s why we built The Unlocked Agency. We put the foundation in place in accounts you own, then work through your actual numbers with you until you know what to change, when to change it and when to leave it alone.</p>
            <p>If you’d rather spend that time running your business and pay us to manage it, I get it. If you’d rather put that money toward hiring someone in-house, I want you to know exactly what to teach them.</p>
            <p><em>I want you to keep us around because we’re worth it to you. You should know how to run it either way.</em></p>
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


