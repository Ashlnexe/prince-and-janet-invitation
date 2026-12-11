import type { Metadata } from "next";
import Image from "next/image";

import Envelope from "./envelope";
import Countdown from "./countdown";
import "./invitation.css";

export const metadata: Metadata = {
  title: "Prince & Janet · Save the Date",
  description: "Join Prince and Janet in Lyon, France on 12 July 2027.",
  icons: { icon: "/wedding/pj-monogram.webp" },
};

export default function Invitation() {
  return (
    <main className="invitation" id="invitation">
      <section className="lake" aria-labelledby="invitation-title">
        <h1 className="accessible-copy" id="invitation-title">Save the date for Prince &amp; Janet’s wedding</h1>
        <p className="dateline lake-date">
          <time dateTime="2027-07-12">12 • 07 • 2027</time>
          <span>Lyon, France</span>
        </p>
        <Envelope />
        <p className="lake-message">We can’t wait to celebrate with you!<br />We hope to see you there.</p>
      </section>
      <section className="formal" id="formal-invitations" aria-labelledby="formal-title">
        <p className="dateline formal-date"><span>Lyon, France</span><time dateTime="2027-07-12">12.07.2027</time></p>
        <Countdown />
        <Image className="portrait" src="/wedding/pj-portrait.webp" width={269} height={301} alt="A black-and-white keepsake photograph of Prince and Janet embracing." unoptimized />
        <h2 id="formal-title"><Image src="/wedding/formal-invitations.webp" width={370} height={108} alt="Formal invitations to come" unoptimized /></h2>
        <p className="address-note">Join us in Lyon as we say “I do.”<br />It would mean the world to have you there.</p>
        <a className="address-button" href="/wedding/Prince-and-Janet-Save-the-Date.png" download="Prince-and-Janet-Save-the-Date.png">Get the invite</a>
      </section>
      <footer className="farewell">
        <Image className="monogram" src="/wedding/pj-monogram.webp" width={104} height={111} alt="" unoptimized />
        <p className="farewell-message">We can’t wait to celebrate with you!<br />More details to come.</p>
        <p className="signoff">All of our love,</p>
        <Image className="signature" src="/wedding/pj-signature.webp" width={444} height={87} alt="Prince & Janet" unoptimized />
        <a className="return-link" href="#invitation"><span aria-hidden="true">‹</span> Back to invitation</a>
      </footer>
    </main>
  );
}

