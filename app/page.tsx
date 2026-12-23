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
                <span>Own your</span>{" "}<span><em>marketing.</em></span>
              </h1>
              <p>
                We build the systems behind your business’s growth. From websites, landing pages and paid ads to your CRM, automated follow-ups and revenue tracking, everything works together around how you run your business and where you want to take it.
              </p>
              <div className="ownership-promise">We build it. We teach you how it works. You own it.</div>
              <div className="actions">{button}<a className="jump-story" href="#how">See how it works <span aria-hidden="true">↓</span></a></div>
              <div className="independent">12 weeks of hands-on coaching.{" "}
                <span className="retainer-note"><svg className="key-lock" aria-hidden="true" width="20" height="22" viewBox="0 0 22 24">
                  <path className="key-shackle" d="M7 13V8a5 5 0 0 1 10 0v4" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round"/>
                  <rect x="4" y="11" width="16" height="12" rx="3.5" fill="currentColor"/>
                  <path d="M12 16v3" stroke="var(--g)" strokeWidth="2.2" strokeLinecap="round"/>
                  <circle cx="12" cy="16" r="1.8" fill="var(--g)"/>
                </svg>No ongoing retainer required.</span>
              </div>
            </div>
          </div>
        </section>
        <section className="track-record" aria-label="Client results and typical launch time">
          <dl className="wrap">
            <div><dt>Service businesses served</dt><dd>55+</dd></div>
            <div><dt>Client revenue</dt><dd>$6M</dd></div>
            <div><dt>Typical first ad launch</dt><dd>7 days</dd></div>
          </dl>
        </section>

        <section className="light" id="how" aria-labelledby="foundation-title">
          <div className="wrap area">
            <div className="tag">How it works</div>
            <h2 id="foundation-title">Build the foundation. <em>Then scale with ads.</em></h2>
            <p className="foundation-intro">For a lot of service business owners, it’s felt like there were only three ways to bring in more work.</p>
            <ol className="owner-options">
              <li><h3>Hire an agency.</h3><p>You pay a monthly retainer for someone to run your marketing. But what happens if you want to bring it in-house?</p></li>
              <li><h3>Buy a course.</h3><p>You spend your evenings learning how to build it all yourself after a full day of running your business.</p></li>
              <li><h3>Pay a lead broker.</h3><p>One homeowner requests a quote on HomeAdvisor. You pay for the lead, and other contractors can get that same request. Their phone blows up. Now you’re racing to call first and quote lowest. It’s a race to the bottom.</p></li>
            </ol>
            <div className="fourth-option">
              <div className="tag">04 · The Unlocked Agency</div>
              <h3 className="owner-choice">We offer a fourth option.</h3>
              <p className="foundation-intro">Hire us to build a marketing system you own. We set it up in your accounts, launch your campaigns and teach you how to run it. Keep us on your team for as long as it makes business sense.</p>
            </div>
            <h3 className="owner-choice business-examples">How can we bring you more customers without understanding how you win them today?</h3>
            <p className="foundation-intro">We sit down with your team and follow real customers from a referral, a Google search or a message on social media all the way to a paid invoice. We look at your CRM, who handles each step and what needs to change as you grow.</p>
            <p className="foundation-intro">Even two concrete contractors might need different systems. One takes every call between pours. The other has three estimators covering different service areas. That changes what we ask on the landing page, where each request goes and who follows up.</p>
            <p className="foundation-intro"><strong>Here’s what that looks like for a solo contractor and a med spa with a front desk.</strong></p>
            <div className="paths">
              <article>
                <div className="tag">Concrete contractor</div>
                <h3>Qualify the job while you’re on a pour.</h3>
                <p>A homeowner clicks your patio ad and submits their address, project size and photos. Your system checks your service area and job minimum. If the project fits, it can text back, “Thanks for reaching out about your patio! When’s a good time to call?”</p>
                <p><strong>No reply?</strong> Choose a friendly automated check-in or handle it personally. Once you agree on a time, the call goes on your calendar with the project details. Hire an estimator down the road? We can route those calls straight to them.</p>
              </article>
              <article>
                <div className="tag">Med spa</div>
                <h3>Fill a new provider’s open appointments.</h3>
                <p>You’ve hired an esthetician with openings on Tuesdays and Thursdays. Your facial ad takes clients to a page with the treatment details and that provider’s available times. Returning clients can book directly. New clients can choose a consultation.</p>
                <p><strong>Someone has a question?</strong> Your front desk sees the inquiry and can pick up the conversation. Once the client books, the system stops following up about scheduling and sends appointment reminders instead.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="program" aria-labelledby="program-title">
          <div className="area wrap grid">
            <div>
              <div className="tag">Your 12-week program</div>
              <h2 id="program-title">We build it with you. <em>Then we hand you the keys.</em></h2>
              <p>What work do you want more of? How much can your team take on? We look at what referrals, search and social content already bring in, then decide where paid ads can fill the gaps.</p>
              <p>We build in accounts you control from day one. You’ll see how everything connects and learn how to change it as your business grows.</p>
              <div className="actions">{button}</div>
            </div>
            <div className="steps">
              {[
                ["Week 1 // Build the foundation", "We build your landing pages and connect your website, calendar and call tracking to your CRM. We set up a custom sales pipeline around how you work, then test it together. Can a lead qualify, book and get the right follow-up while you’re busy? Once that works, we launch your first ads."],
                ["Weeks 2–11 // Follow the money", "On a 30-minute call each week, we trace real inquiries through bookings, estimates and paid invoices. We coach you through what to change, whether that’s the ad, the page, the timing of a reminder or the budget."],
                ["Week 12 // Take the lead", "You lead the review. You’ll know how to adjust a campaign, route leads to a new hire and see what you earned. We leave you with a written guide your team can use long after the last call."]
              ].map(([title,body])=><article key={title}><h3>{title}</h3><p>{body}</p></article>)}
            </div>
          </div>
        </section>

        <section className="compare-surface" aria-labelledby="different">
          <div className="wrap area better">
          <div className="tag">Compare the approach</div>
          <h2 id="different">What changes when <em>you own the system?</em></h2>
          <style>{`
            .own-hero .retainer-note{display:inline-block;max-width:100%}
            .own-hero .key-lock{display:inline-block;width:1.25em;height:1.36em;vertical-align:-.26em;margin-right:.34em;overflow:visible}
            .key-lock .key-shackle{transform-origin:7px 12px;transform:rotate(-32deg)}
            @media(prefers-reduced-motion:no-preference){
              .key-lock .key-shackle{animation:unlock-hero 720ms 650ms ease-in-out both}
              @keyframes unlock-hero{0%{transform:rotate(0)}22%{transform:translateY(1px)}62%{transform:rotate(-40deg)}83%{transform:rotate(-28deg)}100%{transform:rotate(-32deg)}}
            }
            #main .own-hero .ownership-promise{font-size:clamp(18px,1.5vw,23px);line-height:1.35;font-weight:700;text-wrap:balance;margin-top:18px}
            #main .own-hero .copy h1 span+span{margin-left:0}
            #main .program{background:#fff;color:var(--ink)}
            #main .program .tag:before,#main .program em{color:var(--olive)}
            #main .program .cta:hover{background:var(--ink);color:#fff}
            #main .program h2{font-size:clamp(36px,4vw,68px);margin:16px 0 24px}
            #main #foundation-title{max-width:24ch}
            #main .foundation-intro{max-width:76ch}
            #main .owner-options{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(20px,3vw,48px);padding:0;margin:32px 0 40px;list-style:none;counter-reset:option}
            #main .owner-options li{border-top:1px solid var(--olive);padding-top:16px;counter-increment:option}
            #main .owner-options li:before{content:counter(option,decimal-leading-zero);font:700 16px/1.3 var(--display);color:var(--olive)}
            #main .owner-options h3,#main .owner-choice{font-size:clamp(24px,2.1vw,34px);line-height:1.15;margin:12px 0}
            #main .owner-options p{margin:0;font-size:clamp(16px,1.15vw,19px);opacity:1}
            #main .owner-choice{color:var(--olive)}
            #main .fourth-option{background:var(--ink);color:#fff;border-radius:16px;padding:clamp(22px,3vw,42px)}
            #main .fourth-option :is(.tag,.owner-choice){color:var(--g)}
            #main .fourth-option p{color:#fff;opacity:1;margin-bottom:0}
            #main .business-examples{margin-top:36px;max-width:44ch}
            #main .foundation-intro+.foundation-intro{margin-top:16px}
            @media(max-width:819px){#main .owner-options{grid-template-columns:1fr}}
            #main .paths{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px;margin-top:32px}
            #main .paths article{background:white;border:1px solid var(--line-light);padding:clamp(20px,2.3vw,36px);border-radius:16px}
            #main .paths .tag{color:var(--olive)}
            #main .paths h3{font-size:clamp(25px,2.3vw,38px);margin:16px 0}
            #main .paths p{font-size:clamp(16px,1.15vw,19px);max-width:none;opacity:1}
            #main .paths p+p{border-top:1px solid var(--line-light);margin-top:20px;padding-top:16px}
            #main .paths strong{color:var(--olive)}
            #main .better{padding-top:0}
            #main .track-record{border-bottom:1px solid var(--line-light)}
            #main .track-record dt{max-width:20ch;margin-inline:auto}
            @media(max-width:819px){#main .paths{grid-template-columns:1fr;gap:16px}#main .track-record dt{max-width:12ch}}
            #main .area,#main .voices{padding-block:clamp(48px,5.25vw,88px)}
            #main .compare-surface,#main .drawing.spend,#main #faq{background:#fff;color:var(--ink)}
            #main .compare-surface em,#main .compare-surface .tag:before,#main .spend em,#main .spend .tag:before{color:var(--olive)}
            #main .better,#main #about{border:0}
            #main .better h2{max-width:none;margin-bottom:28px}
            #main .track-record dt{font-size:clamp(11px,1vw,14px);line-height:1.35;letter-spacing:.04em}
            #recent-sales .sale-list li{background:var(--gray);border-color:var(--line-dark);color:#fff}
            #recent-sales .sale-list li>b,#recent-sales .sale-list li>span,#recent-sales .sale-line strong{color:#fff;opacity:1}
            #recent-sales .sale-line>span{color:var(--g)}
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
                ["A website template with your logo on it.", "Landing pages built around the decision your customer needs to make, from requesting a quote to booking a consultation."],
                ["The same ads as the business down the street.", "Campaigns built around your work, your market and the services you have room to sell."],
                ["A lead notification in your inbox.", "You choose what happens next. Send an instant reply, route the lead to your team for a call or combine the two."],
                ["A report full of clicks and impressions.", "A way to connect ad spend to booked appointments, closed sales and revenue."],
                ["A support ticket every time your team changes.", "The access and training to update your own forms, calendars and automations."],
                ["Separate specialists for your website, ads and sales software.", "One team that works with yours to connect the whole process."],
                ["Switching agencies can mean starting over.", "Keep your accounts, customer records and campaign history, whoever manages them next."]
              ].map(([typical,unlocked])=><tr key={typical}>
                <td><div className="compare-line"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 10h12"/></svg><div><b>The typical agency</b>{typical}</div></div></td>
                <td><div className="compare-line"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 10 5 5 9-10"/></svg><div><b>The Unlocked way</b>{unlocked}</div></div></td>
              </tr>)}
            </tbody>
          </table>
          </div>
        </section>
        <ClosedSales />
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
            <p>I grew up around family-owned businesses in the trades. I spent much of my childhood in service and sales offices or sitting on the tailgate of somebody’s truck shooting the shit with contractors. I developed a tremendous respect for the people behind these businesses because I understood what was riding on their success long before I understood anything about marketing.</p>
            <p>Years later, I found myself sitting across the table from those same business owners, selling advertising for one of the largest digital marketing companies in the country.</p>
            <p><strong>“You’re the sixth marketing company I’ve worked with.”</strong></p>
            <p>I’d hear that far more often than I should have. My response was always, “Well, I’ll do my best to be your last.”</p>
            <p>And I meant it.</p>
            <p>I advanced quickly within the company, but the more businesses I worked with, the more I began questioning the fundamental approach to marketing.</p>
            <p>We were selling nearly identical strategies to businesses with entirely different operational structures, profit margins, sales processes and growth objectives.</p>
            <p><strong>How could we intelligently scale customer acquisition without understanding the business acquiring the customer?</strong></p>
            <p>What was their cost to acquire a paying customer? Their average transaction value? Their closing ratio? Where were they losing opportunities? If we doubled their lead volume tomorrow, could their operational infrastructure support it?</p>
            <p>And perhaps most importantly, if I was going to recommend that a business owner spend another dollar, shouldn’t I be able to articulate what that dollar was expected to accomplish?</p>
            <p>I became fascinated with the relationship between marketing, sales and operations. The more I studied it, the more apparent it became that generating demand was only one component of building a scalable business.</p>
            <p><strong>So in 2025, I went out on my own.</strong></p>
            <p>I spent my first year working closely with business owners across multiple industries, engineering marketing systems around their individual business models. We connected customer acquisition, sales pipelines, automation and revenue attribution, giving owners visibility into the entire lifecycle of a customer.</p>
            <p>Then Caleb and I decided to become our own case study.</p>
            <p>We combined his background in sales with the infrastructure and acquisition strategies I’d developed for my clients and launched <a className="rugged-link" href="https://ruggedamericanexteriors.com/" target="_blank" rel="noopener noreferrer">Rugged American Exteriors</a> in North Texas.</p>
            <h3>Seven figures in our first six months.</h3>
            <p>For the first time, I was evaluating every marketing decision from both sides of the table.</p>
            <p>And something became abundantly clear. Once the right infrastructure was established, the ongoing management of it was far less complicated than the marketing industry had led business owners to believe.</p>
            <p>I began restructuring my agency around a principle I wish had been standard practice from the beginning.</p>
            <p><strong>Business owners should own, understand and have the ability to operate the systems responsible for their growth.</strong></p>
            <p>That’s how The Unlocked Agency was born.</p>
            <p>I believe wholeheartedly in outsourcing. Hiring an agency can be an incredibly intelligent allocation of capital and resources. But that decision should be evaluated the same way you’d evaluate any other investment in your company.</p>
            <p>Does it make financial sense? Does it create operational efficiency? Does it contribute to the growth of the business?</p>
            <blockquote style={{fontFamily:"var(--display)",fontStyle:"normal",fontWeight:700}}>An agency should have to earn its place in your business every month. Ownership should never be part of the negotiation.</blockquote>
            <div className="actions">{button}</div>
          </div>
        </section>
        <ClientVoices />
        <section className="light" id="faq">
          <div className="wrap grid area">
            <h2>
              Before we <em>get started.</em>
            </h2>
            <div>
              {[
                [
                  "Does this work if it’s just me?",
                  "Yes. You set the hours you’re available. We can automate qualification, scheduling and follow-up, or just the parts that take up too much of your day. When you hire an estimator or receptionist, we can route new inquiries to them.",
                ],
                [
                  "How does a custom sales pipeline work?",
                  "We build the stages around how you sell. A contractor might use New Lead, Estimate Booked, Quote Sent and Won or Lost. A med spa might track consultations and treatment bookings. As each opportunity moves forward, the system updates its stage, assigns the next step and changes the follow-up to match.",
                ],
                [
                  "What if a customer doesn’t respond?",
                  "If you prefer to call, we can simply remind you when it’s time. If you’d like a drip campaign, we agree on the timing, wording and stopping point for a short series of messages. A reply pauses the sequence so your team can take over. Once someone books, we stop asking them to schedule. Anyone who opts out stops receiving those messages.",
                ],
                [
                  "What if I already have a sales team?",
                  "We decide together who gets each lead based on service, location or availability. If nobody on your team picks it up, the system can alert a manager or route it to someone else.",
                ],
                [
                  "Can we keep our website and software?",
                  "We review what’s working first. Where your tools support it, we connect your existing website, scheduling and invoicing software to your CRM. We’ll explain any gaps before recommending a change.",
                ],
                [
                  "Do I need to spend more on ads?",
                  "We start with your sales and your capacity. If inquiries are going unanswered, we fix that first. If you have room for more customers, we’ll look at your costs and decide what you can afford to spend to win one.",
                ],
                [
                  "Are the leads exclusive to my business?",
                  "Yes. Customers reach you directly. We never resell or share your leads. We also track referrals separately so you can tell what your ads added.",
                ],
                [
                  "What happens if we miss a call?",
                  "Your CRM can log the call, alert the right person and schedule a callback. We set up automatic text replies only for people who have opted in.",
                ],
                [
                  "What can launch in seven days?",
                  "Your first campaign can typically go live within a week of getting access to your accounts, photos and offer details. A full website, custom integrations and ad approvals can take longer.",
                ],
                [
                  "What do I own after 12 weeks?",
                  "Your website, landing pages, ad accounts, contacts, campaign history, automations and written guide stay with you. You have admin access from the start. Your team can change an offer or launch another campaign without asking us.",
                ],
                [
                  "What will I keep paying for?",
                  "We quote the build and coaching together. Budget separately for ads, hosting and software. Ongoing management is optional. For revenue-sharing partnerships, we agree in advance on which sales count, how we track them and what percentage we earn.",
                ],
                [
                  "What should I bring to the discovery call?",
                  "Think of one service you want to grow and one recent customer. We’ll walk through how they found you, what happened next and where you’d like help. We’ll also discuss timing, budget and whether the program fits.",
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


