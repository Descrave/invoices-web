import Link from "next/link";
import PublicHeader from "./components/PublicHeader";
import PublicFooter from "./components/PublicFooter";

const groups = [
  { icon:"↗", title:"Sell", text:"Manage clients, products and services, then prepare clear quotes or estimates." },
  { icon:"✓", title:"Do the work", text:"Capture job cards, billable time and recurring rent records without retyping the same details." },
  { icon:"◎", title:"Get paid", text:"Move from draft invoice to issued invoice, payment, receipt, credit note and statement." },
  { icon:"▦", title:"Run the business", text:"Keep cash, expenses, stock, staff, assets and vehicle records in one connected workspace." },
  { icon:"□", title:"Finish the paperwork", text:"Create delivery notes, warranty cards and reusable company documents when the job is done." },
];

const feeds = ["Quote / Estimate", "Job Card", "Time Billing", "Rent Book"];
const records = ["Cashbook & expenses", "Staff & roster", "Stock control", "Asset register", "Vehicle logbook", "Company documents"];

export default function HomePage() {
  return (
    <div className="publicSite">
      <PublicHeader />
      <main>
        <section className="publicHero">
          <div className="publicHeroGlow one"/><div className="publicHeroGlow two"/>
          <div className="publicContainer heroGrid">
            <div className="heroCopy">
              <div className="publicEyebrow"><span/> Built for practical small-business work</div>
              <h1>Run the work.<br/><em>Send the paperwork.</em><br/>Get paid.</h1>
              <p>One workspace for quotes and estimates, jobs, invoices, payments and the everyday records that keep a business moving.</p>
              <div className="heroActions">
                <Link className="publicPrimaryButton" href="/workspace">Get started</Link>
                <a className="publicSecondaryButton" href="#workflow">See how it works <span>→</span></a>
              </div>
              <div className="heroTrust"><span>✓ Flexible currencies</span><span>✓ Your tax terminology</span><span>✓ Numbered PDFs</span></div>
            </div>
            <div className="productStage" aria-label="Product workflow preview">
              <div className="stageWindow">
                <div className="stageTop"><div className="stageBrand"><span className="publicBrandMark"><i/><i/><i/><i/></span><b>Business workspace</b></div><div className="stageAvatar">BC</div></div>
                <div className="stageBody">
                  <aside><span className="active">Overview</span><span>Clients</span><span>Documents</span><span>Business records</span></aside>
                  <div className="stageContent">
                    <small>WORK TO PAYMENT</small><h2>One connected flow</h2>
                    <div className="flowRail">
                      <div><b>Quote / Estimate</b><span>Prepare the offer</span></div><i>→</i>
                      <div><b>Draft Invoice</b><span>Review the billing</span></div><i>→</i>
                      <div><b>Invoice</b><span>Issue the document</span></div>
                    </div>
                    <div className="stageCards"><div><span>Payment recorded</span><strong>Paid</strong></div><div><span>Customer document</span><strong>Receipt ready</strong></div></div>
                  </div>
                </div>
              </div>
              <div className="floatingNote"><span>✓</span><div><b>Less retyping</b><small>Work records flow into billing.</small></div></div>
            </div>
          </div>
        </section>

        <section className="publicSection" id="features">
          <div className="publicContainer">
            <div className="sectionIntro"><div><span className="sectionKicker">MORE THAN INVOICING</span><h2>The documents and records around the invoice matter too.</h2></div><p>Keep the commercial flow clear without forcing every part of your business into a basic invoice screen.</p></div>
            <div className="featureGrid">{groups.map((g,i)=><article className={i===4?"featureCard wide":"featureCard"} key={g.title}><div className="featureIcon">{g.icon}</div><h3>{g.title}</h3><p>{g.text}</p><a href={i<3?"#workflow":"#modules"}>Explore the flow <span>→</span></a></article>)}</div>
          </div>
        </section>

        <section className="publicSection workflowSection" id="workflow">
          <div className="publicContainer workflowGrid">
            <div className="workflowCopy"><span className="sectionKicker">ONE BILLING DESTINATION</span><h2>Start where the work starts. Finish with the invoice.</h2><p>Quotes, jobs, time and rent records can all feed into the same Draft Invoice process. Review once, issue once, and keep the financial record consistent.</p><div className="workflowFeeds">{feeds.map(x=><div key={x}><span>✓</span>{x}</div>)}</div><Link className="publicSecondaryButton dark" href="/workspace">Open the workspace <span>→</span></Link></div>
            <div className="workflowBoard"><div className="boardHead"><span>Source document</span><span>Billing destination</span></div>{feeds.map((x,i)=><div className="boardRow" key={x}><div><b>{x}</b><small>{i===0?"Accepted customer offer":i===1?"Completed billable work":i===2?"Approved time entries":"Selected rental rows"}</small></div><span className="boardArrow">→</span><div className="draftDestination"><b>Draft Invoice</b><small>Ready for review</small></div></div>)}</div>
          </div>
        </section>

        <section className="publicSection flexibilitySection">
          <div className="publicContainer flexibilityGrid">
            <div className="flexVisual"><div className="currencyCard"><small>DOCUMENT SETTINGS</small><h3>Your business decides the format.</h3><div><span>Currency</span><b>Any configured currency</b></div><div><span>Tax label</span><b>VAT, GST, Tax or custom</b></div><div><span>Numbering</span><b>Prefix, year, padding & sequence</b></div><div><span>Language</span><b>Regional preferences</b></div></div></div>
            <div><span className="sectionKicker">BUILT FOR DIFFERENT MARKETS</span><h2>International flexibility without pretending every business works the same way.</h2><p>Control currencies, symbol placement, decimal formatting, tax terminology and document numbering from the business settings.</p><ul className="cleanList"><li><span>✓</span> Multiple enabled business currencies</li><li><span>✓</span> Inclusive or exclusive tax pricing</li><li><span>✓</span> User-controlled document numbering</li><li><span>✓</span> Mobile-friendly operational screens</li></ul></div>
          </div>
        </section>

        <section className="publicSection recordsSection" id="modules">
          <div className="publicContainer"><div className="centerIntro"><span className="sectionKicker">BUSINESS RECORDS</span><h2>Keep the supporting records close to the work.</h2><p>Add the practical modules your business needs, without turning every record into another disconnected spreadsheet.</p></div><div className="recordGrid">{records.map((r,i)=><div key={r}><span>{["↕","♙","▤","◇","◉","▧"][i]}</span><b>{r}</b><small>{["Track money in and out","Schedule and record attendance","Monitor items and movements","Keep a register of business assets","Record trips and vehicle activity","Prepare reusable business paperwork"][i]}</small></div>)}</div></div>
        </section>

        <section className="publicSection pricingTeaser" id="pricing">
          <div className="publicContainer pricingPanel"><div><span className="sectionKicker">MODULAR BY DESIGN</span><h2>Use the tools your business needs.</h2><p>Start with the core billing workflow, add operational modules as they become useful, or choose the complete business workspace.</p></div><div className="pricingOptions"><div><span>Core</span><b>Billing essentials</b><small>Clients, products, quotes, invoices and payment documents.</small></div><div className="featured"><span>Complete</span><b>Full workspace</b><small>Core billing plus work, records, staff, stock, assets and documents.</small></div></div><Link className="publicPrimaryButton" href="/workspace">Start in the workspace</Link></div>
        </section>

        <section className="finalCta"><div className="publicContainer"><span className="sectionKicker light">READY WHEN YOU ARE</span><h2>Less switching. Less retyping.<br/>More business in one place.</h2><p>Set up your business workspace, create your first client, and take a document through the full billing flow.</p><div className="heroActions centered"><Link className="publicPrimaryButton lightButton" href="/workspace">Create account</Link><Link className="publicSecondaryButton onDark" href="/workspace">Sign in</Link></div></div></section>
      </main>
      <PublicFooter />
    </div>
  );
}
