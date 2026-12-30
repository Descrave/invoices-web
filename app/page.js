import Link from "next/link";
import PublicHeader from "./components/PublicHeader";
import PublicFooter from "./components/PublicFooter";
import { moduleSets, allModuleCount } from "./lib/moduleCatalog";

const feeds = ["Quote / Estimate", "Job Cards", "Time Billing", "Rent Book"];
const steps = [
  { number: "01", title: "Capture the work", body: "Create quotes, record jobs, track time or manage rent in the right place." },
  { number: "02", title: "Prepare the invoice", body: "Bring billable work into a draft invoice for review before issuing." },
  { number: "03", title: "Keep records connected", body: "Track invoices, payments and the documents your business relies on." },
];

function ProductPreview() {
  return <div className="dcrProductPreview" aria-label="Illustration of a Descrave business workflow">
    <div className="dcrPreviewTop"><span className="dcrPreviewDots" aria-hidden="true"><i/><i/><i/></span><strong>Descrave workspace</strong><span className="dcrPreviewBadge">Workflow preview</span></div>
    <div className="dcrPreviewBody">
      <div className="dcrPreviewRail" aria-hidden="true"><span className="active">Overview</span><span>Clients</span><span>Quotes</span><span>Draft invoices</span><span>Payments</span></div>
      <div className="dcrPreviewMain"><div className="dcrPreviewLabel">YOUR WORK, CONNECTED</div><h2>From the first quote to the final record.</h2>
        <div className="dcrPreviewFlow"><div><small>START</small><b>Quote / Job / Time</b><span>Capture business activity</span></div><span className="dcrPreviewArrow" aria-hidden="true">→</span><div className="focus"><small>REVIEW</small><b>Draft invoice</b><span>Check before issuing</span></div><span className="dcrPreviewArrow" aria-hidden="true">→</span><div><small>FINISH</small><b>Invoice & payment</b><span>Keep the record</span></div></div>
        <div className="dcrPreviewBottom"><span><b>One workspace</b><small>Practical tools, connected</small></span><span className="dcrPreviewReady">✓ Ready for review</span></div>
      </div>
    </div>
  </div>;
}

export default function HomePage() {
  return <div className="publicSite dcrHome"><PublicHeader/><main>
    <section className="publicHero dcrHero"><div className="publicContainer dcrHeroGrid">
      <div className="heroCopy"><div className="publicEyebrow"><span/>BUSINESS WORK, SIMPLIFIED</div>
        <h1>Run the work.<br/><em>Send the paperwork.</em><br/>Get paid.</h1>
        <p>Quotes, jobs, invoices, payments and everyday business records, together in one practical workspace.</p>
        <div className="heroActions"><Link className="publicPrimaryButton" href="/signup">Get started <span aria-hidden="true">→</span></Link><Link className="publicSecondaryButton" href="/explore">Explore all modules</Link></div>
        <div className="heroTrust"><span>✓ Flexible currencies</span><span>✓ Your tax terminology</span><span>✓ Numbered PDFs</span></div>
      </div><ProductPreview/>
    </div></section>
    <section className="dcrHomeStrip" aria-label="Descrave at a glance"><div className="publicContainer dcrHomeStripInner"><div><strong>{allModuleCount}</strong><span>current tools</span></div><div><strong>{moduleSets.length}</strong><span>connected module sets</span></div><div><strong>One</strong><span>business workspace</span></div><Link href="/features">See what's included <span aria-hidden="true">→</span></Link></div></section>
    <section className="publicSection dcrHomeSteps"><div className="publicContainer"><div className="dcrSectionLead"><span className="sectionKicker">HOW DESCRAVE WORKS</span><h2>Less switching. More getting things done.</h2><p>Start with the work you're doing. Keep the paperwork and billing connected as your business moves forward.</p></div><div className="dcrStepsGrid">{steps.map(step=><article key={step.number}><span>{step.number}</span><h3>{step.title}</h3><p>{step.body}</p></article>)}</div></div></section>
    <section className="publicSection workflowSection"><div className="publicContainer workflowGrid"><div className="workflowCopy"><span className="sectionKicker">ONE BILLING DESTINATION</span><h2>Start where the work starts. Finish with the invoice.</h2><p>Quotes, jobs, time and rent records converge on Draft Invoice instead of creating separate billing systems.</p><div className="workflowFeeds">{feeds.map(x=><div key={x}><span>✓</span>{x}</div>)}</div></div><div className="workflowBoard">{feeds.map(x=><div className="boardRow" key={x}><div><b>{x}</b><small>Source record</small></div><span className="boardArrow">→</span><div className="draftDestination"><b>Draft Invoice</b><small>Billing review</small></div></div>)}</div></div></section>
    <section className="publicSection recordsSection" id="modules"><div className="publicContainer"><div className="centerIntro"><span className="sectionKicker">EVERY MODULE WE OFFER</span><h2>Tools for the whole working day.</h2><p>Explore the complete product map, grouped around the jobs your business needs to do.</p></div><div className="homeModuleGroups">{moduleSets.map(s=><article key={s.set}><div><span>BUSINESS MODULE</span><h3>{s.name}</h3><small>{s.short}</small></div><ul>{s.items.map(x=><li key={x}>✓ {x}</li>)}</ul></article>)}</div><div className="homeModuleActions"><Link className="publicPrimaryButton" href="/explore">Explore full feature map</Link><Link className="publicSecondaryButton" href="/pricing">View plans</Link></div></div></section>
    <section className="finalCta"><div className="publicContainer"><span className="sectionKicker light">DESCRAVE BUSINESS SUITE</span><h2>One place for the work behind every invoice.</h2><p>Choose Core Billing or the Complete Business Suite. Start with the tools that fit your business.</p><div className="heroActions centered"><Link className="publicPrimaryButton lightButton" href="/signup">Create account</Link><Link className="publicSecondaryButton onDark" href="/pricing">Compare plans</Link></div></div></section>
  </main><PublicFooter/></div>;
}
