import Link from "next/link";
import PublicHeader from "../components/PublicHeader";
import PublicFooter from "../components/PublicFooter";
import { moduleSets } from "../lib/moduleCatalog";

export const metadata = {
  title: "Pricing | Unlimited Invoicing from $6.99 | Descrave",
  description: "Create unlimited invoices and quotations with Core Billing for US$6.99/month. Get the full Descrave Business Suite for US$13.99/month.",
};

const corePrice = 6.99;
const completePrice = 13.99;
const money = (n) => `$${n.toFixed(2)}`;
const groups = ["A", "B", "C", "D", "E", "F"]
  .map((set) => moduleSets.find((group) => group.set === set))
  .filter(Boolean);
const check = <span className="dp-check" aria-hidden="true">✓</span>;

export default function PricingPage() {
  return (
    <div className="publicSite publicInner dp-page">
      <PublicHeader />
      <main>
        <section className="dp-hero">
          <div className="publicContainer dp-heroInner">
            <span className="dp-eyebrow">SIMPLE PRICING. SERIOUS BUSINESS TOOLS.</span>
            <h1>Unlimited invoices.<br /><span>Room for everything else.</span></h1>
            <p>Start with professional billing for just $6.99 a month. When your business needs more, unlock the entire connected suite without starting over.</p>
            <div className="dp-heroPills"><span>✓ Unlimited invoices on Core</span><span>✓ Unlimited quotes &amp; estimates</span><span>✓ AI assistant included</span></div>
            <a className="dp-heroLink" href="#plans">Compare the plans <span aria-hidden="true">↓</span></a>
          </div>
        </section>

        <section className="dp-pricing" id="plans">
          <div className="publicContainer">
            <div className="dp-heading"><span className="dp-eyebrow">TWO PLANS, NO COMPLEXITY</span><h2>Pick what fits your business today.</h2><p>Both plans give you unlimited use of their included billing tools while your subscription is active. AI usage has separate monthly credit allowances.</p></div>
            <div className="dp-cards">
              <article className="dp-card">
                <div className="dp-planLabel">THE BILLING ESSENTIALS</div>
                <h3>Core Billing</h3>
                <p className="dp-planSub">Everything you need to quote customers and get invoices out the door.</p>
                <div className="dp-price"><strong>{money(corePrice)}</strong><span>USD / month</span></div>
                <div className="dp-unlimited"><span aria-hidden="true">∞</span><div><b>UNLIMITED INVOICES</b><small>Create and issue as many invoices as your business needs.</small></div></div>
                <ul className="dp-features">
                  {["Unlimited quotes and estimates", "Unlimited draft and issued invoices", "Client and customer management", "Products and services catalogue", "Customizable business documents", "Descrave Assist with 200 AI credits / month"].map((item) => <li key={item}>{check}{item}</li>)}
                </ul>
                <Link className="dp-button dp-outline" href="/signup">Start with Core <span aria-hidden="true">→</span></Link>
                <p className="dp-cardNote">Great for freelancers, consultants and growing businesses.</p>
              </article>
              <article className="dp-card dp-featured">
                <div className="dp-ribbon">BEST FOR RUNNING YOUR WHOLE BUSINESS</div>
                <div className="dp-planLabel">THE COMPLETE WORKSPACE</div>
                <h3>Complete Business Suite</h3>
                <p className="dp-planSub">Your billing, records and operations working together in one place.</p>
                <div className="dp-price"><strong>{money(completePrice)}</strong><span>USD / month</span></div>
                <div className="dp-unlimited"><span aria-hidden="true">∞</span><div><b>UNLIMITED INVOICES + ALL SIX SETS</b><small>Everything in Core, plus the full suite of business tools.</small></div></div>
                <ul className="dp-features">
                  {["Everything included in Core Billing", "Payments, receipts and statements", "Cashbook and expense tracking", "Job cards, time billing and rent book", "Warranty cards and delivery notes", "Staff, stock, assets and vehicle tools", "Company documents", "Descrave Assist with 600 AI credits / month"].map((item) => <li key={item}>{check}{item}</li>)}
                </ul>
                <Link className="dp-button dp-solid" href="/signup">Choose Complete <span aria-hidden="true">→</span></Link>
                <p className="dp-cardNote">Only {money(completePrice - corePrice)} more per month than Core.</p>
              </article>
            </div>
            <div className="dp-trustLine">One workspace. Your customers and documents stay with you when you upgrade.</div>
          </div>
        </section>

        <section className="dp-modules">
          <div className="publicContainer">
            <div className="dp-heading"><span className="dp-eyebrow">WHAT'S INSIDE COMPLETE?</span><h2>Six connected sets. One subscription.</h2><p>Keep your business records organized, from the first quotation to everyday operations.</p></div>
            <div className="dp-moduleGrid">{groups.map((group) => <article key={group.set} className="dp-module"><div className="dp-moduleTop"><span>SET {group.set}</span><small>{group.set === "A" ? "Both plans" : "Complete"}</small></div><h3>{group.name}</h3><ul>{group.items.map((item) => <li key={item}>{check}{item}</li>)}</ul></article>)}</div>
          </div>
        </section>

        <section className="dp-free">
          <div className="publicContainer dp-freeInner"><div><span className="dp-eyebrow">EXPLORE BEFORE YOU SUBSCRIBE</span><h2>Try it. See how much easier billing can be.</h2><p>Get started with up to five issued invoices and five issued quotes or estimates before choosing a paid plan. With Core or Complete, invoice and quotation issuance is unlimited while subscribed.</p><Link className="dp-button dp-solid" href="/signup">Get started <span aria-hidden="true">→</span></Link></div><div className="dp-freeStats"><div><strong>5</strong><span>Free issued invoices</span></div><div><strong>5</strong><span>Free issued quotes</span></div><div><strong>∞</strong><span>Invoices with Core or Complete</span></div></div></div>
        </section>
        <section className="dp-disclaimer"><div className="publicContainer"><p>Prices shown in USD per month. Paystack checkout converts the selected plan price to ZAR and shows the amount before payment. AI usage is subject to monthly credit limits (Core: 200; Complete: 600); unlimited invoices do not mean unlimited AI requests. Subscription activation, renewals and cancellation features are being finalized. This page does not process payments.</p></div></section>
      </main>
      <PublicFooter />
      <style>{`
        .dp-page{--dp-navy:#102b49;--dp-blue:#1764b1;--dp-ink:#142c47;--dp-muted:#5c7086;--dp-border:#dbe6f1;color:var(--dp-ink)}
        .dp-hero{background:radial-gradient(circle at 90% 5%,#2673b7 0%,transparent 38%),linear-gradient(120deg,#0b223d,#123f69 72%,#18598b);color:white;padding:92px 0 108px}
        .dp-heroInner{max-width:1050px}.dp-eyebrow{display:inline-block;font-size:12px;font-weight:850;letter-spacing:.15em;color:#2674bd}.dp-hero .dp-eyebrow{color:#9bd5ff}.dp-hero h1{font-size:clamp(42px,6.1vw,76px);line-height:1.07;letter-spacing:-.045em;margin:22px 0 24px;font-weight:850;max-width:960px}.dp-hero h1 span{color:#91d5ff}.dp-hero p{font-size:clamp(16px,1.7vw,20px);line-height:1.7;color:#dceaf7;max-width:740px}.dp-heroPills{display:flex;flex-wrap:wrap;gap:12px;margin:28px 0}.dp-heroPills span{border:1px solid #ffffff40;background:#ffffff12;border-radius:999px;padding:10px 15px;font-weight:700;font-size:13px}.dp-heroLink{color:white;font-weight:800;text-decoration:underline;text-underline-offset:6px}
        .dp-pricing{background:#f4f8fc;padding:80px 0}.dp-heading{text-align:center;max-width:780px;margin:0 auto 42px}.dp-heading h2{font-size:clamp(29px,3.5vw,43px);letter-spacing:-.035em;margin:12px 0}.dp-heading p{color:var(--dp-muted);line-height:1.7;font-size:16px}.dp-cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px;align-items:stretch;max-width:1110px;margin:auto}.dp-card{position:relative;background:white;border:1px solid var(--dp-border);border-radius:25px;padding:36px;box-shadow:0 16px 42px #1539590d;display:flex;flex-direction:column;min-width:0}.dp-featured{border:2px solid #2477c8;box-shadow:0 22px 50px #1c70bd24;padding:35px}.dp-ribbon{position:absolute;top:-16px;right:22px;background:#1764b1;color:white;padding:9px 15px;border-radius:99px;font-size:10px;font-weight:900;letter-spacing:.07em}.dp-planLabel{color:#1764b1;font-size:11px;letter-spacing:.12em;font-weight:900}.dp-card h3{font-size:29px;letter-spacing:-.035em;margin:10px 0}.dp-planSub{color:var(--dp-muted);line-height:1.6;min-height:52px}.dp-price{display:flex;align-items:baseline;gap:11px;margin:18px 0 25px}.dp-price strong{font-size:clamp(43px,4vw,57px);letter-spacing:-.055em}.dp-price span{color:var(--dp-muted);font-weight:700}.dp-unlimited{display:flex;align-items:center;gap:14px;border:1px solid #a9d5f7;background:#eaf6ff;padding:17px;border-radius:15px;margin-bottom:25px}.dp-unlimited>span{font-size:43px;line-height:1;color:#1764b1;font-weight:800}.dp-unlimited b{display:block;font-size:13px;color:#0b4b80;letter-spacing:.025em}.dp-unlimited small{display:block;color:#426b8b;line-height:1.45;margin-top:4px}.dp-features,.dp-module ul{list-style:none;padding:0;margin:0}.dp-features{display:grid;gap:15px;flex:1}.dp-features li,.dp-module li{display:flex;gap:11px;align-items:flex-start;line-height:1.5;font-size:14px}.dp-check{color:#17845e;font-weight:900;flex:none}.dp-button{display:flex;justify-content:center;align-items:center;gap:10px;border-radius:12px;padding:16px 22px;font-weight:850;text-decoration:none!important;transition:transform .15s ease,background .15s ease;margin-top:30px}.dp-button:hover{transform:translateY(-2px)}.dp-outline{border:2px solid #1764b1;color:#145c9f!important;background:white}.dp-solid{background:#1764b1;color:white!important;border:2px solid #1764b1}.dp-cardNote{font-size:12px;color:var(--dp-muted);text-align:center;margin:15px 0 0}.dp-trustLine{text-align:center;color:#627b94;font-size:13px;margin-top:28px}
        .dp-modules{padding:86px 0;background:white}.dp-moduleGrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}.dp-module{border:1px solid var(--dp-border);background:#fbfdff;border-radius:18px;padding:24px;min-width:0}.dp-moduleTop{display:flex;justify-content:space-between;gap:10px;align-items:center}.dp-moduleTop span{background:#e6f2fc;color:#1764b1;padding:6px 10px;border-radius:7px;font-size:11px;font-weight:900}.dp-moduleTop small{font-weight:800;color:#657c91}.dp-module h3{font-size:19px;margin:17px 0}.dp-module ul{display:grid;gap:10px}.dp-module li{font-size:13px;color:#526a82}
        .dp-free{background:#edf5fc;padding:70px 0}.dp-freeInner{display:grid;grid-template-columns:1.3fr 1fr;align-items:center;gap:60px}.dp-free h2{font-size:clamp(28px,3.4vw,42px);line-height:1.2;letter-spacing:-.03em;margin:12px 0}.dp-free p{color:#526a82;line-height:1.7}.dp-free .dp-button{display:inline-flex}.dp-freeStats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.dp-freeStats div{background:white;border:1px solid #d4e4f2;border-radius:15px;padding:20px 10px;text-align:center}.dp-freeStats strong{display:block;font-size:38px;color:#1764b1}.dp-freeStats span{font-size:12px;font-weight:700;color:#526a82}.dp-disclaimer{padding:28px 0 40px;background:#f7f9fc}.dp-disclaimer p{font-size:12px;line-height:1.7;color:#62758a;max-width:950px;margin:auto;text-align:center}
        .dp-page :is(a,button):focus-visible{outline:3px solid #f2a63d;outline-offset:4px}
        @media(max-width:850px){.dp-cards{grid-template-columns:1fr;max-width:580px}.dp-moduleGrid{grid-template-columns:repeat(2,minmax(0,1fr))}.dp-freeInner{grid-template-columns:1fr;gap:30px}.dp-hero{padding:65px 0 75px}}
        @media(max-width:560px){.dp-hero{padding:48px 0 60px}.dp-heroPills{gap:8px}.dp-heroPills span{font-size:11px;padding:8px 10px}.dp-pricing,.dp-modules{padding:56px 0}.dp-card{padding:26px 22px}.dp-featured{padding:25px 21px}.dp-ribbon{right:10px;font-size:9px;max-width:80%;text-align:center}.dp-planSub{min-height:0}.dp-moduleGrid{grid-template-columns:1fr}.dp-freeStats{grid-template-columns:1fr}.dp-freeStats div{display:flex;align-items:center;justify-content:space-between;padding:14px 18px}.dp-freeStats strong{font-size:30px}.dp-price strong{font-size:46px}}
      `}</style>
    </div>
  );
}
