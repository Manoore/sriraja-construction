import Image from "next/image";
import { site } from "@/lib/site";
import { Logo } from "./Logo";

/** Holding page shown while `site.comingSoon` is true. The full site stays in the code, ready to switch back on. */
export default function ComingSoon() {
  return (
    <main className="soon">
      <Image className="soon-bg" src="/images/apartment.jpg" alt="" fill priority sizes="100vw" />
      <div className="soon-inner">
        <Logo />
        <p className="soon-label">Coming soon</p>
        <h1>Our new website is on its way.</h1>
        <p className="soon-text">Homes, apartments and commercial buildings in Hyderabad.</p>
      </div>
      <p className="soon-foot">&copy; {new Date().getFullYear()} {site.name}, {site.city}</p>
    </main>
  );
}
