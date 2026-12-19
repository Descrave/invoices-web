import Link from "next/link";
import PublicHeader from "../components/PublicHeader";
import PublicFooter from "../components/PublicFooter";
import { moduleSets, allModuleCount } from "../lib/moduleCatalog";

export const metadata = {
  title: "Features | Descrave Business Suite",
  description: "Explore every Descrave Business Suite tool, from invoicing and financial documents to work records and business operations.",
};

const summaries = {
  A: "Build the customer relationship, prepare documents, issue invoices and record payments.",
  B: "Complete the financial paperwork that follows an invoice.",
  C: "Keep everyday cash movements and business expenses organized.",
  D: "Capture jobs, time and recurring rental records that feed into billing.",
  E: "Prepare delivery and warranty documentation after an invoice is issued.",
  F: "Maintain the staff, stock, asset, vehicle and company records that support daily operations.",
};

export default function FeaturesPage() {
  return (
    <div className="publicSite publicInner descraveFeatures">
      <PublicHeader />
      <main>
        <section className="innerHero">
          <div className="publicContainer">
            <span className="sectionKicker">DESCRAVE BUSINESS SUITE · FEATURES</span>
            <h1>All the practical tools behind your business.</h1>
            <p>From the first quote to the final receipt, with the work records, financial documents and everyday business tools around it.</p>
            <div className="moduleCountPill">{moduleSets.length} connected product groups · {allModuleCount} tools and capabilities</div>
            <div className="heroActions centered">
              <Link className="publicPrimaryButton" href="/signup">Get started</Link>
              <Link className="publicSecondaryButton" href="/how-it-works">See how it works →</Link>
            </div>
          </div>
        </section>

        <section className="publicSection exactModules">
          <div className="publicContainer">
            <div className="centerIntro">
              <span className="sectionKicker">EXPLORE THE SUITE</span>
              <h2>Choose what fits the way you work.</h2>
              <p>Six clear groups, with every currently listed tool shown below. Your business records stay within one workspace.</p>
            </div>
            <div className="exactModuleGrid">
              {moduleSets.map((group, index) => (
                <article key={group.set} id={`set-${group.set.toLowerCase()}`}>
                  <div className="exactSetHead">
                    <span>0{index + 1} / {moduleSets.length.toString().padStart(2, "0")}</span>
                    <small>{group.short}</small>
                  </div>
                  <h2>{group.name}</h2>
                  <p className="descraveFeatureSummary">{summaries[group.set]}</p>
                  <ul>{group.items.map(item => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul>
                </article>
              ))}
            </div>
            <div className="exactComplete">
              <div>
                <span className="sectionKicker">COMPLETE BUSINESS SUITE</span>
                <h2>All six groups. One business workspace.</h2>
                <p>Core Billing, Financial Documents, Cash & Expenses, Work & Billing, Fulfilment & Warranty, and Business Operations.</p>
              </div>
              <Link className="publicPrimaryButton" href="/pricing">Explore plans</Link>
            </div>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
