import Link from "next/link";

export default function Navigation() {
  return <header id="top"><nav aria-label="Main navigation" className="wrap">
    <Link className="brand" href="/" aria-label="Joseph Elsayyid, home">Joseph Elsayyid</Link>
    <div className="navlinks"><Link href="/#engineering">Work</Link><Link href="/#leadership">Leadership</Link><Link href="/#about">About</Link><Link href="/#writing">Writing</Link><a href="#contact">Contact</a></div>
    <a className="cv" href="/resume.pdf">Résumé</a>
  </nav></header>;
}
