import Link from "next/link";

export default function PublicFooter() {
  return (
    <footer className="publicFooter">
      <div className="publicFooterGrid">
        <div>
          <div className="publicBrand footerBrand">
            <span className="publicBrandMark" aria-hidden="true"><i/><i/><i/><i/></span>
            <span>Business Core</span>
            <b>Preview</b>
          </div>
          <p>A connected workspace for billing, work records and the practical documents that keep a small business moving.</p>
        </div>
        <div><h3>Product</h3><a href="#features">Features</a><a href="#workflow">How it works</a><a href="#pricing">Pricing</a></div>
        <div><h3>Workspace</h3><Link href="/workspace">Sign in</Link><Link href="/workspace">Create account</Link></div>
        <div><h3>Launch status</h3><span>Public preview</span><span>Web application</span><span>Store distribution planned</span></div>
      </div>
      <div className="publicFooterBottom"><span>Temporary product identity. Final name and domain will be selected before launch.</span><span>© {new Date().getFullYear()} Business Core</span></div>
    </footer>
  );
}
