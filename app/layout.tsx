import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";

const siteTitle = "Joseph Elsayyid, Robotics and Embedded Systems";
const description = "Engineering portfolio of Joseph Elsayyid, founding engineer at Dexterous Labs and Yale Technology Management candidate. Robotics, embedded sensing and AI hardware.";
export const metadata: Metadata = {
  metadataBase: new URL("https://josephelsayyid.com"),
  title: siteTitle, description, alternates: { canonical: "/" },
  openGraph: { title: siteTitle, description, url: "/", images: ["/joseph-elsayyid-hero.png"] },
  twitter: { card: "summary_large_image", title: siteTitle, description, images: ["/joseph-elsayyid-hero.png"] }
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return <html lang="en"><body>
    <a className="skip" href="#main">Skip to content</a>
    <Navigation />
    <main id="main">{children}</main>
    <footer id="contact"><div className="wrap">

      <h2>Let’s talk.</h2>
      <a className="email" href="mailto:elsayyidjoseph@gmail.com">elsayyidjoseph@gmail.com</a>
      <div className="foot"><span>Joseph Elsayyid</span><a href="https://github.com/jelsayyid">GitHub</a><a href="https://www.linkedin.com/in/joseph-elsayyid">LinkedIn</a><a href="/resume.pdf">Résumé</a><a href="#top">Back to top</a></div>
    </div></footer>
  </body></html>;
}
