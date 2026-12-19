import "./styles.css";
import "./staffRoster.css";
import "./stockControl.css";
import "./setFStandalone.css";

export const metadata = {
  title: "Ledgerly",
  description: "Business documents, simply organized.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}