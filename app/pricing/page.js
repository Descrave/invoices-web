import Link from "next/link";
import PublicHeader from "../components/PublicHeader";
import PublicFooter from "../components/PublicFooter";
import { moduleSets } from "../lib/moduleCatalog";

export const metadata = {
  title: "Pricing | Descrave Business Suite",
  description: "Two straightforward monthly plans: Core Billing for US$4.99 or Complete Business Suite for US$11.99.",
};

const money = (amount) => `$${amount.toFixed(2)}`;
const corePrice = 4.99;
const completePrice = 11.99;
const extra = completePrice - corePrice;
const core = moduleSets.find((group) => group.set === "A");
const completeGroups = ["A", "B", "C", "D", "E", "F"]
  .map((code) => moduleSets.find((group) => group.set === code))
  .filter(Boolean);

export default function PricingPage() {
  return (
    <div className="publicSite publicInner descravePricing">
      <PublicHeader />
      <main>
        <section className="innerHero pricingHero">
          <div className="publicContainer">
            <span className="sectionKicker">DESCRAVE BUSINESS SUITE · PRICING</span>
            <h1>Two simple plans.<br />One business that keeps moving.</h1>
            <p>Start with professional billing, or run your entire business from one connected suite. No add-on shopping and no complicated package combinations.</p>
            <div className="pricingPreviewPill">Two monthly packages · Prices shown in USD</div>
          </div>
        </section>

        <section className="publicSection exactPricing">
          <div className="publicContainer">
            <div className="descravePlanGrid">
              <article className="descravePlanCard">
                <span className="sectionKicker">ESSENTIAL BILLING</span>
                <h2>Core Billing</h2>
                <div className="descravePrice"><strong>{money(corePrice)}</strong><span>/ month</span></div>
                <p>For businesses that need clear quotes, accurate invoices and a straightforward way to manage customer billing.</p>
                <div className="descraveUnlimited">Core tools included with an active subscription</div>
                <ul>
                  {(core?.items || ["Quotes and estimates", "Draft invoices", "Invoices", "Customers and catalogue"]).map((item) => (
                    <li key={item}><span aria-hidden="true">✓</span>{item}</li>
                  ))}
                </ul>
                <Link className="publicSecondaryButton" href="/signup">Start with Core</Link>
              </article>

              <article className="descravePlanCard featured">
                <div className="descraveRecommended">BEST OVERALL VALUE</div>
                <span className="sectionKicker">ALL SIX SETS INCLUDED</span>
                <h2>Complete Business Suite</h2>
                <div className="descravePrice"><strong>{money(completePrice)}</strong><span>/ month</span></div>
                <p>Everything in Core plus financial records, work management, post-invoice documents and standalone business tools.</p>
                <div className="descraveUnlimited">All included tools available with an active subscription</div>
                <ul>
                  {completeGroups.map((group) => (
                    <li key={group.set}><span aria-hidden="true">✓</span>{group.name}</li>
                  ))}
                </ul>
                <Link className="publicPrimaryButton" href="/signup">Choose Complete Suite</Link>
              </article>
            </div>

            <div className="descraveAddOnIntro">
              <span className="sectionKicker">WHY CHOOSE COMPLETE?</span>
              <h2>All Business Tools. Upgrade for {money(extra)} more.</h2>
              <p>Upgrade from Core to Complete for one predictable monthly price.</p>
            </div>
            <div className="exactModuleGrid">
              {completeGroups.map((group) => (
                <article key={group.set}>
                  <div className="exactSetHead"><span>SET {group.set}</span><small>{group.set === "A" ? "Both plans" : "Complete plan"}</small></div>
                  <h2>{group.name}</h2>
                  <ul>{group.items.map((item) => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="completePlanSection">
          <div className="publicContainer completePlan">
            <div>
              <span className="sectionKicker">ONE CONNECTED WORKSPACE</span>
              <h2>Start small. Grow without changing systems.</h2>
              <p>Core gives you the billing foundation. Complete adds Sets B–F while keeping the same customers, catalogue, invoices and business workspace.</p>
              <div className="completeTags">{completeGroups.map((group) => <span key={group.set}>{group.name}</span>)}</div>
            </div>
            <div className="completePriceBox">
              <small>COMPLETE BUSINESS SUITE</small>
              <b>{money(completePrice)} / month</b>
              <span>Core Billing included · Sets A–F</span>
              <Link className="publicPrimaryButton" href="/signup">Get started with Complete</Link>
            </div>
          </div>
        </section>

        <section className="publicSection allowanceSection">
          <div className="publicContainer">
            <div className="centerIntro">
              <span className="sectionKicker">TRY THE CORE WORKFLOW</span>
              <h2>Explore before subscribing.</h2>
              <p>Start with up to five issued invoices and five issued quotes or estimates. Continue issuing with Core or unlock the full suite with Complete.</p>
            </div>
            <div className="allowanceGrid">
              <div><strong>5</strong><span>Free issued invoices</span><small>Before paid Core access is required</small></div>
              <div><strong>5</strong><span>Free quote/estimate issues</span><small>Before paid Core access is required</small></div>
              <div><strong>2</strong><span>Simple monthly plans</span><small>Core or Complete</small></div>
            </div>
            <p className="pricingFinePrint">Prices are shown in USD per month. For Paystack checkout, the backend converts the selected price into ZAR and displays the charge before payment. Subscription activation, renewal and cancellation handling are being finalized. The public pricing page does not itself process payments.</p>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
