"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------ */
/*  Hero orbit — two counter-rotating rings of brand chips             */
/* ------------------------------------------------------------------ */

const OUTER_CHIPS: Array<{
  label: string;
  kind: "dark" | "light" | "saffron" | "green";
}> = [
  { label: "⟨AI⟩ Shreni", kind: "dark" },
  { label: "Labha.AI", kind: "saffron" },
  { label: "Saarthi OS", kind: "light" },
  { label: "Rasoee AI", kind: "green" },
  { label: "Mandi Sense", kind: "light" },
  { label: "Dhruv Data", kind: "dark" },
  { label: "Vakta Legal", kind: "light" },
];

const INNER_CHIPS: Array<{
  label: string;
  kind: "dark" | "light" | "saffron" | "green";
}> = [
  { label: "Ganak Labs", kind: "saffron" },
  { label: "Bhasha Bridge", kind: "light" },
  { label: "Kisan Drone Co", kind: "green" },
  { label: "Nidaan Health", kind: "dark" },
  { label: "Vyapar Copilot", kind: "saffron" },
  { label: "Shiksha Kit", kind: "light" },
];

function OrbitRing({
  chips,
  radius,
  reverse,
  duration,
}: {
  chips: Array<{ label: string; kind: string }>;
  radius: string;
  reverse?: boolean;
  duration: number;
}) {
  return (
    <div className={`hero-orbit ${reverse ? "reversed" : ""}`}>
      <div className="ring" />
      {chips.map((c, i) => (
        <span
          key={c.label}
          className={`chip ${c.kind}`}
          style={
            {
              "--r": radius,
              "--dur": `${duration}s`,
              animationDelay: `${-(i / chips.length) * duration}s`,
            } as React.CSSProperties
          }
        >
          <i />
          {c.label}
        </span>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Stats band                                                          */
/* ------------------------------------------------------------------ */

function StatsBand() {
  const stats = [
    { n: "6", label: "Operating brands" },
    { n: "4", label: "Sector theses in market" },
    { n: "3", label: "Languages supported day one" },
    { n: "100%", label: "Built for consumption economics" },
  ];
  return (
    <div className="wrap">
      <div className="stats-band">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <b>{s.n}</b>
            <span className="lbl">{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Interactive take-home calculator                                    */
/* ------------------------------------------------------------------ */

function fmtINR(v: number): string {
  if (v >= 1e7) return `₹${(v / 1e7).toFixed(1).replace(/\.0$/, "")} Cr`;
  if (v >= 1e5) return `₹${(v / 1e5).toFixed(1).replace(/\.0$/, "")} L`;
  if (v >= 1e3)
    return `₹${(v / 1e3).toFixed(0).replace(/\.0$/, "")}k`.replace(
      "₹0k",
      "₹0",
    );
  return `₹${Math.round(v)}`;
}

function Calculator() {
  const [valueCr, setValueCr] = useState(50);
  const trackRef = useRef<HTMLDivElement>(null);

  const updateFill = useCallback(() => {
    const el = trackRef.current?.querySelector("input");
    if (!el) return;
    const pct =
      ((Number((el as HTMLInputElement).value) - 5) / (200 - 5)) * 100;
    el.style.setProperty("--fill", `${pct}%`);
  }, []);

  useEffect(() => {
    updateFill();
  }, [valueCr, updateFill]);

  const value = valueCr * 1e7;

  // PE: headline premium 30%, cash-at-close 60%, fees ~4.5%, earn-out haircut 20%
  const peHeadline = value * 1.3;
  const peCashPart = peHeadline * 0.6;
  const peFees = peHeadline * 0.045;
  const peEarnoutHaircut = peHeadline * 0.2;
  const peTakehome = Math.max(peCashPart - peFees - peEarnoutHaircut, 0);

  // Us: simple all-cash at slight discount to headline, minimal fees
  const ourOffer = value * 1.1;
  const ourFees = value * 0.0075;
  const ourTakehome = ourOffer - ourFees;

  const delta = ourTakehome - peTakehome;

  return (
    <div className="calc-panel">
      <div className="calc-readout">
        <span className="eyebrow light">Drag the dial</span>
        <div className="calc-price">₹{valueCr} Cr</div>
        <div className="calc-track" ref={trackRef}>
          <input
            type="range"
            className="calc-slider"
            min={5}
            max={200}
            step={5}
            value={valueCr}
            aria-label="Company value in crores"
            onChange={(e) => setValueCr(Number(e.target.value))}
          />
          <div className="calc-scale">
            <span>₹5 Cr</span>
            <span>₹200 Cr</span>
          </div>
        </div>
        <div className="calc-win">
          {delta >= 0
            ? `You keep about ${fmtINR(delta)} more with us`
            : "At this size, talk to us — structure beats headline"}
        </div>
      </div>

      <div className="calc-cols">
        <div className="calc-col pe">
          <h4>The typical deal that photographs well</h4>
          <p className="sub">
            Model money on paper. Here is what actually lands.
          </p>
          <div className="line-item">
            <span>
              Headline offer
              <small>Built to impress a press release.</small>
            </span>
            <b>{fmtINR(peHeadline)}</b>
          </div>
          <div className="line-item">
            <span>
              Cash at close (60%)
              <small>The rest rides on earn-outs you do not control.</small>
            </span>
            <b>{fmtINR(peCashPart)}</b>
          </div>
          <div className="line-item">
            <span>
              Fees &amp; process drag
              <small>Months of diligence, bankers, lawyers.</small>
            </span>
            <b className="neg">−{fmtINR(peFees)}</b>
          </div>
          <div className="line-item">
            <span>
              Earn-out risk haircut
              <small>Milestones someone else now controls.</small>
            </span>
            <b className="neg">−{fmtINR(peEarnoutHaircut)}</b>
          </div>
          <div className="takehome">
            <span>In your pocket</span>
            <span className="amt">{fmtINR(peTakehome)}</span>
          </div>
        </div>

        <div className="calc-col us">
          <h4>The East AIndia way</h4>
          <p className="sub">Simple majority. Simple terms. Cash.</p>
          <div className="line-item">
            <span>
              All-cash offer
              <small>Straightforward majority stake.</small>
            </span>
            <b>{fmtINR(ourOffer)}</b>
          </div>
          <div className="line-item">
            <span>
              Founder keeps 30–40%
              <small>You ride the upside you created.</small>
            </span>
            <b className="pos">+</b>
          </div>
          <div className="line-item">
            <span>
              Legal &amp; closing
              <small>Weeks, not quarters.</small>
            </span>
            <b className="neg">−{fmtINR(ourFees)}</b>
          </div>
          <div className="takehome">
            <span>Cash at close</span>
            <span className="amt green">{fmtINR(ourTakehome)}</span>
          </div>
        </div>
      </div>

      <p className="keep-note" style={{ textAlign: "center" }}>
        Illustrative math for conversation, not an offer. Every deal is built
        around the founder.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                                */
/* ------------------------------------------------------------------ */

export default function Home() {
  const FAQS = [
    {
      q: "What does East AIndia actually do?",
      a: "We are a holding company. We build, buy and back brands whose core job is applying AI where it matters — legal paperwork, kirana retail, classrooms, clinics, kitchens. Foundation teams make the engines; we make the vehicles.",
    },
    {
      q: "Why 'East AIndia'?",
      a: "The original East India Company sailed halfway around the world because the real trade was in India. The next great trade is intelligence applied to the largest untapped markets on earth — and it starts here again. Our name says exactly what we are: India companies with A.I. in their spine. Hence EAST-A-INDIA.",
    },
    {
      q: "Are you a fund or an operator?",
      a: "Operators first. We hold permanent capital but every brand has its own P&L, its own team, and a mandate to ship. We do not run portfolio spreadsheets from a distance; we sit inside the work.",
    },
    {
      q: "Do I have to move to Bengaluru?",
      a: "No. Our brands are remote-first across India with pods wherever the problem lives — Lucknow for agri, Chennai for manufacturing AI, Delhi for legal, and so on.",
    },
    {
      q: "We're a small team with revenue but no famous logo. Do you buy at that stage?",
      a: "That is precisely our favorite profile. We buy profitable, sensible businesses from ₹2 Cr upward — no vanity metrics required.",
    },
    {
      q: "How fast can you move?",
      a: "First call within 48 hours of your note reaching us. Term sheet intent within two weeks if it clicks. Closings as fast as 45 days when numbers are clean.",
    },
  ];

  const criteria = [
    {
      t: "Applied, not aspirational",
      d: "Real users doing real work with the model in the loop today — not a demo waiting for funding.",
    },
    {
      t: "Token-hungry by design",
      d: "The more it works, the more compute it consumes. Consumption compounding is the business model.",
    },
    {
      t: "India-first distribution",
      d: "Built for Bharat's price points and languages, exportable everywhere else.",
    },
    {
      t: "Simple to explain",
      d: "If a shopkeeper can't tell you what it does in one line, we pass.",
    },
    {
      t: "Defensible workflow moat",
      d: "Data loops, switching costs, or community — something deeper than a wrapper.",
    },
    {
      t: "Unit economics that survive",
      d: "Contribution margin per user that improves as models get cheaper, not worse.",
    },
    {
      t: "A team worth backing",
      d: "Founders who know their customer by name, not just by segment.",
    },
    {
      t: "No smoke-and-mirrors AI",
      d: "If 'AI' is a slide garnish rather than the engine, we'll pass politely.",
    },
  ];

  const companies = [
    {
      name: "Shreni",
      letter: "श",
      dotClass: "dot-shreni",
      cardClass: "",
      desc: "AI back-office for Indian SMEs — GST filings, invoicing, compliance on autopilot.",
      tag: "SME Finance · Live",
    },
    {
      name: "Saarthi",
      letter: "स",
      dotClass: "dot-sage",
      cardClass: "saff",
      desc: "Conversational commerce copilot for kirana and D2C stores, in 12 Indic languages.",
      tag: "Retail · Beta",
    },
    {
      name: "Kisan Drones",
      letter: "क",
      dotClass: "dot-mandi",
      cardClass: "",
      desc: "Drone-agronomy network putting computer vision in every district's field.",
      tag: "Agri · Pilot",
    },
    {
      name: "Nidaan",
      letter: "नि",
      dotClass: "dot-rasoi",
      cardClass: "navy",
      desc: "Clinical documentation and triage assistant built for Indian hospital workflows.",
      tag: "Health · R&D",
    },
    {
      name: "Bhasha Bridge",
      letter: "भा",
      dotClass: "dot-loom",
      cardClass: "",
      desc: "Indic translation and dubbing studio — models fine-tuned on 22 scheduled languages.",
      tag: "Language · Live",
    },
    {
      name: "Labha.Trade",
      letter: "ला",
      dotClass: "dot-shreni",
      cardClass: "",
      desc: "Research and execution copilot for India's 150M+ new-market investors.",
      tag: "Capital Markets · Beta",
    },
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      {/* ================= NAV ================= */}
      <header className="site-header">
        <div className="wrap nav-shell-wrap">
          <nav className="nav-shell" aria-label="Main">
            <a href="#" className="brand">
              East&nbsp;A<span className="ai">I</span>ndia
              <small>&nbsp;Co.</small>
            </a>
            <div className="nav-links">
              <a href="#companies">Brands</a>
              <a href="#vision">Vision</a>
              <a href="#calculator">Math</a>
              <a href="#faq">Questions</a>
            </div>
            <a href="mailto:hello@eastaindia.com" className="nav-cta">
              Talk to us
            </a>
          </nav>
        </div>
      </header>

      {/* ================= HERO ================= */}
      <section className="hero">
        <OrbitRing chips={OUTER_CHIPS} radius="500px" duration={110} />
        <OrbitRing
          chips={INNER_CHIPS}
          radius="340px"
          duration={80}
          reverse
        />

        <div className="hero-inner">
          <span className="hero-kicker">
            <b />
            Holding company · Est. MMXXVI · India
          </span>
          <h1>
            Everyone builds the models.
            <br />
            <em className="serif-it">We put them to work.</em>
          </h1>
          <p className="hero-sub">
            You didn&rsquo;t spend years perfecting your product only to watch
            general-purpose tools flatten your edge. The next decade of value
            isn&rsquo;t in training compute — <strong>it&rsquo;s in consuming
            it brilliantly.</strong>{" "}
            We are the holding company for that era.
          </p>
          <div className="hero-actions">
            <a href="mailto:hello@eastaindia.com" className="btn btn-saffron">
              Sell your brand to us →
            </a>
            <a href="#vision" className="btn btn-white">
              Read the thesis
            </a>
          </div>
        </div>
      </section>

      {/* ================= STATS ================= */}
      <StatsBand />

      {/* ================= VISION LETTER ================= */}
      <section className="section" id="vision">
        <div className="wrap vision-grid">
          <div>
            <span className="eyebrow">Our vision</span>
            <h2 className="h2">
              TCS industrialized engineering services.
              <br />
              <em>We intend to do it for AI consumption.</em>
            </h2>
            <p className="lede">
              When global software needed building, one company rode the wave
              with maximum effective delivery — and became the most valuable
              services firm on earth. The models exist now. Compute is
              abundant. What nobody has cracked is <strong>who wields
              it best</strong>. That race is won at the application layer,
              in local languages, on local problems, at global scale.
            </p>
            <p style={{ marginTop: 26 }}>
              <a className="arrow-link" href="#companies">
                See how we play it →
              </a>
            </p>
          </div>

          <div className="letter-card">
            <h3>A letter from the founders</h3>
            <p>
              Founders — every boardroom this year heard the same speech:
              build your own model or get disrupted. Most of those projects
              will die the same death: enormous training bills, no
              distribution, no reason to exist once the frontier moves.
            </p>
            <p>
              Meanwhile the actual economy — shops, clinics, courts,
              warehouses, classrooms — still runs on WhatsApp groups and
              paper registers. Between those two facts sits the biggest
              commercial opportunity of our generation.
            </p>
            <ul className="own-list">
              <li>
                <strong>We believe</strong> the enduring AI companies will be
                consumers of intelligence, not just makers of it.
              </li>
              <li>
                <strong>We believe</strong> India is where that thesis gets
                proven fastest.
              </li>
              <li>
                <strong>We believe</strong> holding, not flipping — patient
                capital behind permanent operators.
              </li>
              <li>
                <strong>We believe</strong> the story you are reading right
                now is chapter one.
              </li>
            </ul>
            <p>
              If that sounds like you, skip the pitch deck. Write to us one
              honest paragraph about what you&rsquo;ve built and who uses it.
            </p>
            <div className="signs">
              <div>
                <p className="sig-name">A. Sharma</p>
                <p className="sig-role">Co-founder</p>
              </div>
              <div style={{ textAlign: "right" }}>
                <p className="sig-name">R. Iyer</p>
                <p className="sig-role">Co-founder</p>
              </div>
            </div>
          </div>
          </div>
      </section>

      {/* ================= CRITERIA ================= */}
      <section className="section cream-deep" id="criteria">
        <div className="wrap">
          <div className="section-head center">
            <span className="eyebrow">What we look for</span>
            <h2 className="h2">You&rsquo;ll know in two minutes if we click.</h2>
            <p className="lede" style={{ margin: "0 auto" }}>
              Eight tests, no mystery. Meet most of them and the
              conversation is worth having regardless of sector.
            </p>
          </div>
          <div className="criteria-grid">
            {criteria.map((c, i) => (
              <article className="crit" key={c.t}>
                <span className="crit-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{c.t}</h3>
                <p>{c.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= COMPANIES ================= */}
      <section className="section" id="companies">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">The flotilla</span>
            <h2 className="h2">
              Brands riding the same wave, <em>solving different oceans.</em>
            </h2>
            <p className="lede">
              Six operating companies at various stages — each one a bet that
              applied intelligence beats raw intelligence.
            </p>
          </div>
          <div className="co-grid">
            {companies.map((co) => (
              <article className={`co ${co.cardClass}`} key={co.name}>
                <div className={`co-dot ${co.dotClass}`}>{co.letter}</div>
                <h3>{co.name}</h3>
                <p>{co.desc}</p>
                <span className="tag">{co.tag}</span>
              </article>
            ))}
          </div>
          <p style={{ marginTop: 34 }}>
            <a className="arrow-link" href="mailto:hello@eastaindia.com">
              Your brand belongs here? →
            </a>
          </p>
        </div>
      </section>

      {/* ================= MANIFESTO / CONTRAST ================= */}
      <section className="manifesto section" id="thesis">
        <div className="wrap manifesto-wrap">
          <span className="eyebrow light">The contrast</span>
          <h2>
            The last holding company that mattered here{" "}
            <em>traded spices.</em> This one trades intelligence.
          </h2>
          <p>
            Four hundred years ago the world&rsquo;s most valuable company
            got rich on India&rsquo;s trade — extraction dressed up as
            partnership. We carry the name with full irony and better
            intentions: this time the compound interest flows inward, to
            Indian builders solving Indian problems with world-class AI.
          </p>
          <div className="contrast-row">
            <div className="contrast-col old">
              <h4>They optimized extraction</h4>
              <ul>
                <li>Took wealth out of the country</li>
                <li>Monopoly on trade routes</li>
                <li>Led with armies and charters</li>
                <li>Profit flowed to distant shareholders</li>
                <li>Measured everything in bullion shipped home</li>
              </ul>
            </div>
            <div className="vs-badge">vs.</div>
            <div className="contrast-col new">
              <h4>We optimize consumption</h4>
              <ul>
                <li>Compounding capability inside India</li>
                <li>Distribution via open APIs and app stores</li>
                <li>Lead with products people love</li>
                <li>Upside stays with founders and operators</li>
                <li>Measure tokens put to productive use</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIAL 1 ================= */}
      <section className="section">
        <div className="wrap quote">
          <blockquote>
            &ldquo;They understood the market in <mark>one phone call</mark>.
            No guru theater, no deck-polishing — just sharp questions and a
            fast yes.&rdquo;
          </blockquote>
          <div className="quote-person">
            <span className="quote-avatar av-a">PS</span>
            <div>
              <b>Priya S.</b>
              <span>Founder, retail-tech brand (acquired)</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CALCULATOR ================= */}
      <section className="section cream-deep" id="calculator">
        <div className="wrap">
          <div className="section-head center">
            <span className="eyebrow">The real math</span>
            <h2 className="h2">What founder ownership looks like with us.</h2>
            <p className="lede" style={{ margin: "0 auto" }}>
              We structure deals so founders stay wealthy AND stay in the
              game — simple majority buys, you keep meaningful skin.
            </p>
          </div>
          <Calculator />
        </div>
      </section>

      {/* ================= OBJECTIONS ================= */}
      <section className="section" id="objections">
        <div className="wrap">
          <div className="section-head center">
            <span className="eyebrow">Fair doubts</span>
            <h2 className="h2">What founders ask before they trust us.</h2>
          </div>
          <div className="objections-grid">
            <article className="crit">
              <span className="crit-num">01</span>
              <h3>&ldquo;You&rsquo;re just another roll-up.&rdquo;</h3>
              <p>
                Roll-ups strip costs and flip. We run permanent operating
                companies and share upside with the people who built them.
              </p>
            </article>
            <article className="crit">
              <span className="crit-num">02</span>
              <h3>&ldquo;AI winters could kill the thesis.&rdquo;</h3>
              <p>
                We consume whichever engine wins — GPT, Gemini, Llama, the
                next thing. Cheaper, better models only fatten our margins.
              </p>
            </article>
            <article className="crit">
              <span className="crit-num">03</span>
              <h3>&ldquo;Holding companies trade at discounts.&rdquo;</h3>
              <p>
                At exit, sure. We optimize for durable businesses and
                founder liquidity, not a public-market multiple arbitrage.
              </p>
            </article>
            <article className="crit">
              <span className="crit-num">04</span>
              <h3>&ldquo;Won&rsquo;t you cannibalize my brand?&rdquo;</h3>
              <p>
                Brands keep identities, teams and roadmaps. Shared is only
                the infrastructure layer underneath.
              </p>
            </article>
            <article className="crit">
              <span className="crit-num">05</span>
              <h3>&ldquo;Remote means nobody ships.&rdquo;</h3>
              <p>
                Small pods near the problem, obsessive async writing, quarterly
                onsites. We measure output, not hours.
              </p>
            </article>
            <article className="crit">
              <span className="crit-num">06</span>
              <h3>&ldquo;Too early for us — come back later.&rdquo;</h3>
              <p>
                Fine by us. We&rsquo;d rather earn your trust over two years
                than win an auction against a spreadsheet.
              </p>
            </article>
            </div>
        </div>
      </section>

      {/* ================= TESTIMONIAL 2 ================= */}
      <section className="section cream-deep">
        <div className="wrap quote">
          <blockquote>
            &ldquo;Post-acquisition, our roadmap <mark>doubled in velocity</mark>.
            Turns out shared infra plus autonomy is a superpower, not a
            contradiction.&rdquo;
          </blockquote>
          <div className="quote-person">
            <span className="quote-avatar av-b">AM</span>
            <div>
              <b>Arjun M.</b>
              <span>Co-founder, fintech brand in the fleet</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="section" id="faq">
        <div className="wrap">
          <div className="section-head center">
            <span className="eyebrow">Common questions</span>
            <h2 className="h2">Answering the obvious ones first.</h2>
          </div>
          <div className="faq-list">
            {FAQS.map((f) => (
              <details className="faq" key={f.q}>
                <summary>
                  {f.q}
                  <span className="chev">▾</span>
                </summary>
                <p className="faq-body">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA ================= */}
      <section className="final-cta section">
        <div className="cta-inner wrap">
          <span className="wave-hands" role="img" aria-label="Namaste hands">
            🙏
          </span>
          <span className="eyebrow">Ready when you are</span>
          <h2>You built something worth scaling. Let&rsquo;s multiply it.</h2>
          <p>No pitch deck required. One paragraph about your brand works.</p>
          <a href="mailto:hello@eastaindia.com" className="btn btn-white">
            hello@eastaindia.com
          </a>
          <p style={{ marginTop: 28, fontSize: 15 }}>
            Not ready yet? Explore{" "}
            <a href="#companies" style={{ color: "#fff" }}>
              the fleet
            </a>{" "}
            or{" "}
            <a href="#faq" style={{ color: "#fff" }}>
              read the FAQ
            </a>
            .
          </p>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="site-footer">
        <div className="wrap">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#" className="brand" style={{ marginBottom: 16 }}>
                East&nbsp;A<span className="ai">I</span>ndia
                <small>&nbsp;Co.</small>
              </a>
              <p>
                Holding company for brands that put AI to work across India —
                and eventually, everywhere else.
              </p>
              <form className="newsletter">
                <input
                  type="email"
                  placeholder="Get the occasional memo"
                  aria-label="Email address"
                />
                <button type="submit">Join</button>
              </form>
            </div>
            <div className="foot-col">
              <h5>Company</h5>
              <ul>
                <li><a href="#vision">Our vision</a></li>
                <li><a href="#criteria">What we look for</a></li>
                <li><a href="#objections">Fair doubts</a></li>
                <li><a href="#thesis">The thesis</a></li>
              </ul>
            </div>
            <div className="foot-col">
              <h5>Brands</h5>
              <ul>
                <li><a href="#companies">The flotilla</a></li>
                <li><a href="#companies">Shreni</a></li>
                <li><a href="#companies">Saarthi</a></li>
                <li><a href="#companies">Sell us yours →</a></li>
              </ul>
            </div>
            <div className="foot-col">
              <h5>Connect</h5>
              <ul>
                <li><a href="mailto:hello@eastaindia.com">hello@eastaindia.com</a></li>
                <li><a href="#">LinkedIn</a></li>
                <li><a href="#">X / Twitter</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-base">
            <span>© 2026 East AIndia Company. Built with conviction.</span>
            <nav>
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
            </nav>
          </div>
        </div>
      </footer>

      {/* FAQ structured data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
