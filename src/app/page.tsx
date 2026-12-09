import Image from "next/image";

const book = "mailto:hello@n8labs.com?subject=Book%20an%20intro%20call";
const projects = [
  { name: "N8 Legal Identity", category: "Portfolio design", cover: "legal", type: "Legal", mark: "N8" },
  { name: "NovaDash SaaS", category: "Digital product design", cover: "nova", type: "NovaDash", mark: "↗" },
  { name: "Creator Brand System", category: "Visual identity", cover: "creator", type: "Creator", mark: "✳" },
];
const services = [
  ["Websites", "From a portfolio to a storefront, we design the pages your customers use and build the tools your team needs to keep them current."],
  ["Point of sale", "Sales, inventory and receipts in one system, built around what happens at your counter."],
  ["Content management", "A publishing workspace shaped around your content, from the first draft through review to the live page."],
  ["Custom software", "Dashboards, integrations and workflows that connect your tools. Route a lead to sales, match an invoice to a purchase order, or send a support ticket for review."],
];

function Wordmark() {
  return <span className="wordmark"><i className="brandmark" aria-hidden="true" />N8 Labs</span>;
}

export default function Home() {
  return <main id="top">
    <a className="skip" href="#work">Skip to selected work</a>
    <header className="wrap header">
      <a href="#top" aria-label="N8 Labs home"><Wordmark /></a>
      <nav aria-label="Main navigation"><a href="#work">Work</a><a href="#studio">Studio</a><a href="#services">Services</a></nav>
      <a className="call" href={book}>Book a call <span aria-hidden="true">↗</span></a>
    </header>
    <section className="wrap hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="label"><i className="dot" /> Independent software studio</p>
        <h1 id="hero-title">Software,<br/><em>made to fit.</em></h1>
        <p className="intro">Websites, point-of-sale systems and content platforms built around the way your business works.</p>
        <a className="text-link" href="#work">Explore our work <span aria-hidden="true">↓</span></a>
      </div>
      <div className="sculpture"><Image src="/studio-loop.png" width={1000} height={890} priority sizes="(max-width: 700px) 100vw, 54vw" alt="A ribbed vermilion sculpture twisted into a continuous figure eight" /></div>
    </section>
    <section className="work wrap" id="work">
      <div className="section-heading"><h2>Selected <em>work.</em></h2><span className="label">Studio portfolio</span></div>
      <div className="gallery">{projects.map(p=><figure key={p.name}>
        <div className={'cover '+p.cover} aria-hidden="true"><div className="art"><b>{p.mark}</b><span>{p.type}</span></div></div>
        <figcaption><h3>{p.name}</h3><p>{p.category}</p></figcaption>
      </figure>)}</div>
    </section>
    <section className="studio wrap" id="studio"><p className="label">The studio</p><h2>From the first click to the last sale, your software should feel like <em>it belongs.</em></h2>
      <p>We design and build the customer-facing website and the systems behind it. We start by walking through a working day with your team, then put each release in your hands for feedback.</p>
    </section>
    <section className="services wrap" id="services"><h2>What we <em>build.</em></h2><div>{services.map(([name,description])=><details key={name}><summary>{name}<span aria-hidden="true">+</span></summary><p>{description}</p></details>)}</div></section>
    <footer><div className="wrap"><p className="label">Have a project in mind?</p><a className="footer-call" href={book}>Book a <em>call.</em><span aria-hidden="true">↗</span></a><div className="footbar"><Wordmark/><a href="mailto:hello@n8labs.com">hello@n8labs.com</a><a href="#top">Back to top ↑</a></div></div></footer>
  </main>;
}
