import Link from "next/link";
import PublicHeader from "../components/PublicHeader";
import PublicFooter from "../components/PublicFooter";

export const metadata = {
  title: "How It Works | Descrave Business Suite",
  description: "See how Descrave Business Suite connects customers, quotes, work records, invoices, payments and receipts.",
};

const steps = [
  { number: "01", title: "Set up your business", text: "Choose your business details, currencies, tax terminology and document-numbering preferences." },
  { number: "02", title: "Create shared records", text: "Add clients, contacts, products and services once, then reuse those records throughout the workspace." },
  { number: "03", title: "Prepare the offer or record the work", text: "Create a Quote / Estimate, Job Card, Time Billing entry or Rent Book record according to the work you do." },
  { number: "04", title: "Review the Draft Invoice", text: "Bring the selected billable details into Draft Invoice, check amounts and customer information, and prepare for issue." },
  { number: "05", title: "Issue the invoice", text: "Finalize the invoice with its official number and make the PDF available for the customer." },
  { number: "06", title: "Record payment and finish the paperwork", text: "Record payments, issue receipts and maintain related financial and operational documents." },
];

const sources = [
  { name: "Quote / Estimate", text: "Prepare a customer offer, then convert accepted work into a Draft Invoice." },
  { name: "Job Cards", text: "Capture work, labour and materials and select the quantities to bill." },
  { name: "Time Billing", text: "Approve time records and choose the remaining billable minutes." },
  { name: "Rent Book", text: "Select rental rows and prepare Draft Invoices by client and currency." },
];

export default function HowItWorksPage() {
  return (
    <div className="publicSite publicInner descraveHow">
      <PublicHeader />
      <main>
        <section className="innerHero flowHero">
          <div className="publicContainer">
            <span className="sectionKicker">DESCRAVE BUSINESS SUITE · HOW IT WORKS</span>
            <h1>From the work you do<br />to the payment you receive.</h1>
            <p>Descrave connects the steps around billing, so a customer, job or service record does not have to be recreated every time you prepare a new document.</p>
            <div className="heroActions centered">
              <Link className="publicPrimaryButton" href="/signup">Get started</Link>
              <Link className="publicSecondaryButton" href="/features">Explore all features →</Link>
            </div>
          </div>
        </section>

        <section className="publicSection processSection">
          <div className="publicContainer">
            <div className="centerIntro">
              <span className="sectionKicker">THE CORE WORKFLOW</span>
              <h2>Six clear steps. One connected workspace.</h2>
              <p>Start with your business details, work through billing, and keep the supporting documents together.</p>
            </div>
            <div className="processTimeline">
              {steps.map(step => (
                <article key={step.number}>
                  <span className="processNumber">{step.number}</span>
                  <div><h3>{step.title}</h3><p>{step.text}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sourceSection">
          <div className="publicContainer">
            <div className="sourceIntro">
              <span className="sectionKicker">WORK TO BILLING</span>
              <h2>Different starting points. The same Draft Invoice.</h2>
              <p>Choose the record that suits your business. Each of these workflows can feed the existing billing process.</p>
            </div>
            <div className="sourceFlow">
              {sources.map(source => (
                <article key={source.name}>
                  <div><b>{source.name}</b><p>{source.text}</p></div>
                  <span aria-hidden="true">→</span>
                  <div className="destinationCard"><small>ONE BILLING DESTINATION</small><strong>Draft Invoice</strong><em>Review before issue</em></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="publicSection afterInvoice">
          <div className="publicContainer afterGrid">
            <div>
              <span className="sectionKicker">AFTER THE INVOICE</span>
              <h2>The workflow doesn't stop at issue.</h2>
              <p>Track the payment against the issued invoice and create the supporting receipt. Financial documents and business records remain available when needed.</p>
              <Link className="publicSecondaryButton" href="/features">See the full suite →</Link>
            </div>
            <div className="afterChain" aria-label="Invoice to payment to receipt">
              <div><b>Invoice</b><small>Issued and numbered</small></div><span aria-hidden="true">→</span>
              <div><b>Payment</b><small>Recorded against the balance</small></div><span aria-hidden="true">→</span>
              <div><b>Receipt</b><small>Customer-facing record</small></div>
            </div>
          </div>
        </section>

        <section className="innerCta darkInnerCta">
          <div className="publicContainer">
            <span className="sectionKicker light">DESCRAVE BUSINESS SUITE</span>
            <h2>Run the work. Send the paperwork. Get paid.</h2>
            <p>Begin with the core billing workflow and add the practical business tools that fit your operations.</p>
            <Link className="publicPrimaryButton lightButton" href="/signup">Create your account</Link>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
