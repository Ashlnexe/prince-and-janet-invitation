import type { Metadata } from "next";
import Image from "next/image";
import { tankSizes, dispatchNumbers } from "./supply";
import RequestForm from "./request-form";
import "./water.css";

export const metadata: Metadata = {
  title: "Aquaman | Drinking water supply",
  description: "Drinking water tanker delivery from Aquaman H₂O Supply Chain. Choose a tanker from 2,000 to 25,000 litres and contact AJ Transports dispatch.",
  icons: { icon: "/aquaman/logo.svg" }
};

const services = [
  ["Residential supply", "Plan a tank refill for your home or apartment building."],
  ["Commercial supply", "Coordinate a water delivery around your business hours."],
  ["Construction supply", "Arrange bulk water around site access and project schedules."]
];

function Brand() {
  return <a className="aqBrand" href="#top"><Image src="/aquaman/flyer-logo.png" width={510} height={132} alt="Aquaman H₂O Supply Chain" /></a>;
}

function DispatchContacts() {
  return <address className="aqContactBlock"><div className="aqContacts">{dispatchNumbers.map(number =>
    <a key={number} href={`tel:+91${number}`}>{number}</a>
  )}</div>
    <a className="aqEmail" href="mailto:ajtransportsang@gmail.com">ajtransportsang@gmail.com</a>
    <div className="aqPostal"><strong>AJ Transports</strong><br />
      Door No. VI/215A, Areeckal Building,<br />
      Cheriya Vappalassery, Nedumbassery Panchayath,<br />
      Angamaly, Ernakulam District, Kerala 683589
    </div>
  </address>;
}

export default function Aquaman() {
  return <main className="aq" id="top">
    <section className="aqHero">
      <header className="aqHead">
        <Brand/>
        <nav aria-label="Aquaman navigation"><a href="#services">Services</a><a href="#tank-sizes">Tank sizes</a><a href="#request">Contact</a></nav>
        <a className="aqAction" href="#request">Plan a delivery <span>↗</span></a>
      </header>
      <div className="aqCopy"><p className="aqKicker">Drinking water supply</p><h1>Water, where<br/>you need it.</h1><a className="aqAction solid" href="#services">Explore services <span>↓</span></a></div>
      <div className="aqFleetScene">
        <span className="aqFleetWord" aria-hidden="true" />
        <Image className="aqFleetTruck" src="/aquaman/blue-water-truck.webp"
          width={1986} height={720} sizes="(max-width: 700px) 96vw, 75vw"
          alt="Blue Aquaman water tanker with yellow striping, roof rails and twin rear axles" preload />
      </div>
    </section>
    <section id="about" className="aqSection aqAbout">
      <figure><Image src="/aquaman/blue-depot.webp" width={1100} height={733} alt="Blue Aquaman tanker at a water filling depot" /><figcaption>Aquaman / Water transport</figcaption></figure>
      <div><p className="aqKicker">Why Aquaman</p><h2>Water supply starts with your site.</h2>
        <p>Tell us what the water is for, how much your tank holds and where the truck can stop. Those details help dispatch plan a delivery that fits.</p>
        <dl className="aqFacts"><div><dt>Volume</dt><dd>Litres required</dd></div><div><dt>Access</dt><dd>Tanker approach</dd></div><div><dt>Timing</dt><dd>Delivery window</dd></div></dl>
      </div>
    </section>
    <section id="tank-sizes" className="aqSection aqCapacity">
      <p className="aqKicker">Drinking water supply</p><h2>Available tank sizes</h2>
      <ul>{tankSizes.map(size => <li key={size}><strong>{size.toLocaleString("en-IN")}</strong> litres</li>)}</ul>
    </section>
    <section id="services" className="aqSection aqSectors"><p className="aqKicker">Who we serve</p>
      <h2>From apartment tanks to active worksites, every delivery has a destination.</h2>
      <div className="aqCards">{services.map(([title,copy])=><article key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div>
      <a className="aqAction solid" href="#request">Plan a delivery <span>↗</span></a>
    </section>
    <section id="resources" className="aqSection aqResources"><p className="aqKicker">Insights &amp; resources</p><h2>A field guide to<br/>water delivery.</h2>
      <div className="aqStories"><article><div className="aqStoryImage" role="img" aria-label="Side view of the blue Aquaman drinking water tanker"/><div><p className="aqKicker">Ordering guide</p><h3>How much water should you request?</h3><p>Start with the tank capacity and its current level. A half-full 10,000-litre tank has room for roughly 5,000 litres.</p><a href="#request">Prepare your enquiry ↗</a></div></article>
      <article><div><p className="aqKicker">Site preparation</p><h3>Make room for the tanker.</h3><p>Walk the route from the gate to the inlet. Share any tight turns, low clearances or hose access limits with dispatch.</p><a href="#delivery">Read the delivery guide ↓</a></div></article></div>
    </section>
    <section id="reviews" className="aqSection aqReviews"><p className="aqKicker">Client testimonials</p><h2>Customer stories.</h2><div className="aqEmptyReview"><span aria-hidden="true">“</span><p>Customer reviews will appear here once shared with permission.</p></div></section>
    <section id="delivery" className="aqGuide"><div><p className="aqKicker">Delivery guide</p><h2>Before the<br/>truck arrives.</h2></div><div>{[
      ["What details should I share?", "Include the delivery address, the quantity in litres, your intended use and your preferred date."],
      ["Where should the tanker park?", "Identify a level stopping point near your tank. Mention narrow lanes, height limits and the distance to the inlet when you enquire."],
      ["How do I confirm availability?", "Ask dispatch to confirm your service area, water suitability, price and delivery window before scheduling."]
    ].map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
    <section id="request" className="aqSection aqRequest"><div><p className="aqKicker">Delivery enquiry</p><h2>Plan your<br/>water delivery.</h2><p>Call AJ Transports for drinking water supply, pricing and delivery availability.</p><DispatchContacts/></div><RequestForm/></section>
    <footer className="aqFoot aqDirectory"><div><Brand/><p>Drinking water supply for homes, businesses and worksites.</p><DispatchContacts/></div>
      <nav aria-label="Footer company links"><strong>Company</strong><a href="#about">About Aquaman</a><a href="#services">Who we serve</a><a href="#reviews">Customer stories</a></nav>
      <nav aria-label="Footer delivery links"><strong>Delivery</strong><a href="#resources">Resources</a><a href="#delivery">Delivery guide</a><a href="#request">Delivery enquiry</a></nav>
      <div className="aqFootEnd"><small>© Aquaman</small><a href="#top">Back to top ↑</a></div><div aria-hidden="true" className="aqBigBrand" /></footer>
  </main>
}

