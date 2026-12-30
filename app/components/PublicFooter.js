import Link from "next/link";
const columns = [
  {title:"Product",links:[["Explore modules","/explore"],["Features","/features"],["How it works","/how-it-works"],["Pricing","/pricing"]]},
  {title:"Company",links:[["About Descrave","/about"],["Contact","/contact"],["Support","/support"]]},
  {title:"Legal & account",links:[["Privacy policy","/privacy"],["Terms of service","/terms"],["Sign in","/login"],["Create account","/signup"]]},
];
export default function PublicFooter(){return <footer className="publicFooter dcrPublicFooter"><div className="publicFooterGrid"><div><Link className="publicBrand" href="/"><span className="descraveLogoPlaceholder" aria-hidden="true">D</span><span>Descrave</span></Link><p>One connected workspace for billing, practical business records and the work behind every invoice.</p><span>Built for businesses that do more than invoice.</span></div>{columns.map(c=><div key={c.title}><h3>{c.title}</h3>{c.links.map(([label,url])=><Link key={url} href={url}>{label}</Link>)}</div>)}</div><div className="publicFooterBottom"><span>© {new Date().getFullYear()} Descrave Business Suite. All rights reserved.</span><span>Web application · Core Billing & Complete Business Suite</span></div></footer>}
