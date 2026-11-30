import "./globals.css";

export const metadata = {
  title: "DegreeVerify | Credential Verification",
  description: "A demo platform for issuing and verifying digital academic credentials."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}