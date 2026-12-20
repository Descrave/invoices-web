import "./styles.css";
import "./public.css";
import "./staffRoster.css";
import "./stockControl.css";
import "./setFStandalone.css";

export const metadata = {
  title: { default: "Descrave Business Suite", template: "%s | Descrave Business Suite" },
  description: "Quotes, jobs, invoices, payments and practical business records in one connected workspace.",
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
