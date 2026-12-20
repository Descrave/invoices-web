import Link from "next/link";
import PublicHeader from "../components/PublicHeader";
import PublicFooter from "../components/PublicFooter";

export const metadata = {
  title: "About Descrave | Your Business. Simplified.",
  description: "Discover the meaning behind DESCRAVE and how our connected business suite makes everyday work simpler.",
};

const meaning = [
  ["D", "Document Every Transaction", "Keep the paperwork behind your business organised, from quotes to receipts."],
  ["E", "Empower Your Business", "Make confident decisions with practical tools at your fingertips."],
  ["S", "Simplify Financial Management", "Bring billing, statements and everyday financial records together."],
  ["C", "Control Your Cash Flow", "Stay closer to payments, expenses and the money moving through your business."],
  ["R", "Record Every Expense", "Give costs a clear place in your day-to-day business records."],
  ["A", "Automate Everyday Operations", "Reduce repetitive entry through connected workflows and reusable information."],
  ["V", "Visualize Business Performance", "See business activity more clearly as your records come together."],
  ["E", "Elevate Your Success", "Spend less time on administration and more time growing what you've built."],
];

const principles = [
  ["01", "One connected workflow", "From a quote or work record to a draft invoice, keep the journey joined up."],
  ["02", "Built for everyday business", "Straightforward tools for the records, documents and decisions that happen every day."],
  ["03", "You stay in control", "Set your currencies, document numbering, tax labels and business preferences your way."],
];

export default function About() {
  return (
    <div className="publicSite publicInner descraveAbout">
      <PublicHeader />
      <main>
        <section className="aboutHero">
          <div className="publicContainer aboutHeroGrid">
            <div className="aboutHeroCopy">
              <span className="aboutEyebrow"><span className="aboutDot" /> THE IDEA BEHIND DESCRAVE</span>
              <h1>Your Business.<br /><em>Simplified.</em></h1>
              <p>Business moves quickly. Your paperwork, billing and everyday records should move with it. Descrave brings the essentials together in one thoughtful workspace.</p>
              <div className="aboutHeroActions">
                <Link href="/explore" className="publicPrimaryButton">Explore the suite <span aria-hidden="true">↗</span></Link>
                <Link href="/pricing" className="aboutOutlineButton">See our plans <span aria-hidden="true">→</span></Link>
              </div>
            </div>
            <div className="aboutHeroVisual" aria-label="Descrave product philosophy">
              <div className="aboutVisualTop"><span className="aboutMiniDot" /> THE DESCRAVE WAY <span>✦</span></div>
              <div className="aboutVisualWord">DESCRAVE<span>.</span></div>
              <div className="aboutVisualLine">One workspace. Connected work.</div>
              <div className="aboutVisualSteps">
                <div><span>01</span><strong>Capture</strong><small>Work & records</small></div>
                <span className="aboutVisualArrow">→</span>
                <div><span>02</span><strong>Bill</strong><small>Draft & issue</small></div>
                <span className="aboutVisualArrow">→</span>
                <div><span>03</span><strong>Grow</strong><small>Stay organised</small></div>
              </div>
              <div className="aboutVisualFooter">DESIGNED FOR THE WAY SMALL BUSINESSES WORK</div>
            </div>
          </div>
        </section>

        <section className="aboutMeaningSection" id="meaning">
          <div className="publicContainer">
            <div className="aboutSectionHeading">
              <span className="aboutKicker">EIGHT LETTERS. ONE PURPOSE.</span>
              <h2>What does <span>DESCRAVE</span> stand for?</h2>
              <p>Our name is more than a brand. It's a reminder of what business software should help you do.</p>
            </div>
            <div className="aboutMeaningGrid">
              {meaning.map(([letter, title, description], index) => (
                <article className="aboutMeaningCard" key={index}>
                  <div className="aboutLetter">{letter}</div>
                  <div className="aboutMeaningText"><span className="aboutIndex">0{index + 1} / 08</span><h3>{title}</h3><p>{description}</p></div>
                  <span className="aboutCorner" aria-hidden="true">↗</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="aboutStatement">
          <div className="publicContainer aboutStatementInner">
            <span className="aboutKicker">OUR BELIEF</span>
            <h2>Less time managing the paperwork.<br /><em>More time moving forward.</em></h2>
            <p>From the first estimate to the final receipt, your business deserves tools that make sense together.</p>
          </div>
        </section>

        <section className="aboutValuesSection">
          <div className="publicContainer">
            <div className="aboutSectionHeading aboutLeftHeading"><span className="aboutKicker">HOW WE BUILD</span><h2>Simple at heart. Powerful in practice.</h2><p>Three ideas guide how Descrave is designed.</p></div>
            <div className="aboutValuesGrid">
              {principles.map(([number, title, description]) => (
                <article className="aboutValueCard" key={number}><span className="aboutValueNumber">{number}</span><h3>{title}</h3><p>{description}</p></article>
              ))}
            </div>
            <div className="aboutCta"><div><span className="aboutKicker">READY TO EXPLORE?</span><h2>Let's make business feel simpler.</h2><p>Start with Core Billing or discover everything in the Complete Business Suite.</p></div><Link href="/explore" className="aboutCtaButton">Discover Descrave <span aria-hidden="true">→</span></Link></div>
          </div>
        </section>
      </main>
      <PublicFooter />
      <style>{`
        .descraveAbout{--ab-ink:#142943;--ab-blue:#1167ad;--ab-muted:#62748a;--ab-line:#dce7f1}
        .descraveAbout .aboutHero{padding:104px 0 108px;background:radial-gradient(circle at 84% 15%,#d8eaff 0%,transparent 38%),linear-gradient(135deg,#fafdff,#edf5ff);overflow:hidden}
        .descraveAbout .aboutHeroGrid{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:64px}
        .descraveAbout .aboutEyebrow,.descraveAbout .aboutKicker{font-size:11px;font-weight:850;letter-spacing:.16em;color:#1469b1}
        .descraveAbout .aboutEyebrow{display:inline-flex;align-items:center;gap:10px}.descraveAbout .aboutDot,.descraveAbout .aboutMiniDot{width:8px;height:8px;border-radius:50%;background:#2eab86;display:inline-block}
        .descraveAbout .aboutHero h1{font-size:clamp(48px,5.6vw,77px);line-height:1.04;letter-spacing:-.06em;margin:24px 0;color:var(--ab-ink)}
        .descraveAbout .aboutHero h1 em{font-style:normal;color:var(--ab-blue)}.descraveAbout .aboutHeroCopy>p{font-size:17px;line-height:1.85;color:var(--ab-muted);max-width:540px}
        .descraveAbout .aboutHeroActions{display:flex;flex-wrap:wrap;gap:12px;margin-top:30px}.descraveAbout .aboutOutlineButton{min-height:48px;padding:0 20px;display:inline-flex;align-items:center;gap:12px;border:1px solid #a8c8e3;border-radius:10px;color:#165f9e;background:#fff;font-weight:750}
        .descraveAbout .aboutHeroVisual{position:relative;padding:31px;border:1px solid #d2e0ed;border-radius:24px;background:linear-gradient(145deg,#fff,#f7fbff);box-shadow:0 28px 75px #194a781e;transform:rotate(1deg)}
        .descraveAbout .aboutVisualTop{display:flex;gap:9px;align-items:center;color:#66829b;font-size:10px;font-weight:850;letter-spacing:.12em}.descraveAbout .aboutVisualTop>span:last-child{margin-left:auto;color:#1267b1;font-size:24px}
        .descraveAbout .aboutVisualWord{font-size:clamp(34px,4vw,57px);font-weight:900;letter-spacing:-.07em;color:#173e68;margin-top:36px;line-height:1}.descraveAbout .aboutVisualWord span{color:#2ca78a}
        .descraveAbout .aboutVisualLine{font-size:14px;color:#678097;margin-top:12px}.descraveAbout .aboutVisualSteps{display:flex;gap:10px;align-items:center;margin-top:46px}.descraveAbout .aboutVisualSteps>div{flex:1;min-width:0;background:#eef6fd;border:1px solid #d8e8f7;padding:13px 9px;border-radius:12px;display:flex;flex-direction:column;gap:5px}.descraveAbout .aboutVisualSteps>div span{font-size:10px;color:#2173b6;font-weight:850}.descraveAbout .aboutVisualSteps strong{font-size:15px;color:#173d65}.descraveAbout .aboutVisualSteps small{font-size:10px;color:#71859a}.descraveAbout .aboutVisualArrow{font-size:17px;color:#75a6cf}.descraveAbout .aboutVisualFooter{border-top:1px solid #e2eaf2;margin-top:30px;padding-top:19px;font-size:9px;letter-spacing:.13em;font-weight:850;color:#8294a7}
        .descraveAbout .aboutMeaningSection{padding:100px 0;background:#fff}.descraveAbout .aboutSectionHeading{text-align:center;max-width:730px;margin:0 auto 45px}.descraveAbout .aboutSectionHeading h2{font-size:clamp(30px,4vw,47px);letter-spacing:-.045em;color:var(--ab-ink);line-height:1.14;margin:14px 0}.descraveAbout .aboutSectionHeading h2 span{color:var(--ab-blue)}.descraveAbout .aboutSectionHeading p{font-size:16px;color:var(--ab-muted);line-height:1.7}
        .descraveAbout .aboutMeaningGrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px}.descraveAbout .aboutMeaningCard{position:relative;display:flex;align-items:flex-start;gap:20px;padding:25px;border:1px solid var(--ab-line);border-radius:18px;background:linear-gradient(130deg,#fff,#f9fcff);transition:transform .2s,box-shadow .2s,border-color .2s}.descraveAbout .aboutMeaningCard:hover{transform:translateY(-3px);border-color:#a5cbe9;box-shadow:0 16px 35px #143e6410}.descraveAbout .aboutLetter{display:grid;place-items:center;flex:0 0 67px;height:73px;border-radius:15px;background:linear-gradient(145deg,#e3f1ff,#edf7ff);color:#1165ab;font-size:41px;font-weight:900;letter-spacing:-.05em}.descraveAbout .aboutIndex{font-size:10px;font-weight:850;letter-spacing:.1em;color:#91a2b4}.descraveAbout .aboutMeaningCard h3{font-size:19px;line-height:1.3;letter-spacing:-.02em;margin:7px 0;color:#173452}.descraveAbout .aboutMeaningCard p{font-size:13px;line-height:1.7;color:#66798d;margin:0;max-width:360px}.descraveAbout .aboutCorner{position:absolute;right:20px;top:19px;color:#a7bfd4}
        .descraveAbout .aboutStatement{background:linear-gradient(125deg,#102c4e,#155f9f);padding:95px 0;color:#fff;text-align:center}.descraveAbout .aboutStatement .aboutKicker{color:#94d8ed}.descraveAbout .aboutStatement h2{font-size:clamp(31px,4.6vw,53px);letter-spacing:-.045em;line-height:1.2;margin:21px 0}.descraveAbout .aboutStatement h2 em{font-style:normal;color:#a4d9ff}.descraveAbout .aboutStatement p{font-size:16px;line-height:1.7;color:#d1e4f5;max-width:620px;margin:0 auto}
        .descraveAbout .aboutValuesSection{padding:100px 0;background:#f7faff}.descraveAbout .aboutLeftHeading{text-align:left;max-width:800px;margin-left:0}.descraveAbout .aboutValuesGrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:17px}.descraveAbout .aboutValueCard{padding:30px;border:1px solid #dce6f0;background:#fff;border-radius:19px}.descraveAbout .aboutValueNumber{font-size:32px;font-weight:850;letter-spacing:-.05em;color:#a5cbe9}.descraveAbout .aboutValueCard h3{font-size:20px;color:#173452;margin:27px 0 10px}.descraveAbout .aboutValueCard p{font-size:14px;line-height:1.75;color:#66798d}.descraveAbout .aboutCta{margin-top:65px;padding:38px 42px;border-radius:23px;background:#e8f3ff;display:flex;align-items:center;justify-content:space-between;gap:30px;border:1px solid #d3e7f9}.descraveAbout .aboutCta h2{font-size:30px;letter-spacing:-.04em;color:#153b63;margin:10px 0}.descraveAbout .aboutCta p{color:#60768d;line-height:1.6;margin:0}.descraveAbout .aboutCtaButton{white-space:nowrap;padding:15px 22px;border-radius:11px;background:#1468ae;color:#fff;font-weight:800;display:inline-flex;gap:12px;align-items:center}
        @media(max-width:900px){.descraveAbout .aboutHeroGrid{grid-template-columns:1fr;gap:45px}.descraveAbout .aboutHeroVisual{max-width:660px;width:100%;margin:auto}.descraveAbout .aboutValuesGrid{grid-template-columns:1fr 1fr}.descraveAbout .aboutCta{align-items:flex-start;flex-direction:column}}
        @media(max-width:640px){.descraveAbout .aboutHero{padding:65px 0}.descraveAbout .aboutHero h1{font-size:48px}.descraveAbout .aboutHeroVisual{padding:22px;transform:none}.descraveAbout .aboutVisualWord{font-size:38px}.descraveAbout .aboutVisualSteps{gap:5px}.descraveAbout .aboutVisualSteps>div{padding:10px 6px}.descraveAbout .aboutVisualSteps strong{font-size:12px}.descraveAbout .aboutVisualSteps small{font-size:9px}.descraveAbout .aboutMeaningSection,.descraveAbout .aboutValuesSection{padding:65px 0}.descraveAbout .aboutMeaningGrid,.descraveAbout .aboutValuesGrid{grid-template-columns:1fr}.descraveAbout .aboutMeaningCard{padding:19px;gap:15px}.descraveAbout .aboutLetter{flex-basis:54px;height:60px;font-size:34px}.descraveAbout .aboutMeaningCard h3{font-size:17px}.descraveAbout .aboutStatement{padding:70px 0}.descraveAbout .aboutCta{padding:27px}.descraveAbout .aboutCtaButton{white-space:normal}}
        @media(prefers-reduced-motion:reduce){.descraveAbout .aboutMeaningCard{transition:none}}
      `}</style>
    </div>
  );
}
