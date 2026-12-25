import Image from "next/image";
import { basics, company, products, type Product } from "./content";
import officeDashboard from "./images/office-dashboard.webp";
import officePhone from "./images/office-phone.webp";

function Logo() {
  return (
    <a href="#top" className="logo">
      <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true">
        <rect width="32" height="32" rx="7" fill="#20264d" />
        <path d="M22.5 11.2A8.2 8.2 0 1 0 22.5 20.8" fill="none" stroke="#ffd257" strokeWidth="4.6" strokeLinecap="round" />
        <circle cx="23" cy="16" r="2.6" fill="#ff7d5c" />
      </svg>
      <span>{company.name}</span>
    </a>
  );
}

function ProductSection({ product }: { product: Product }) {
  const { id, name, summary, features, demoUrl, demoNote, screen, phone } = product;
  return (
    <section id={id} className={`band product ${id}`} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="product-top">
          <div>
            <h2 id={`${id}-title`}>{name}</h2>
            <p className="lead">{summary}</p>
          </div>
          <div className="try">
            <a className="button" href={demoUrl} target="_blank" rel="noreferrer" aria-label={`Try the ${name} demo (opens in a new tab)`}>
              Try the demo
            </a>
            <p>{demoNote}</p>
          </div>
        </div>
        <div className={phone ? "shots with-phone" : "shots"}>
          <Image className="screen" src={screen.src} alt={screen.alt} />
          {phone && <Image className="phone" src={phone.src} alt={phone.alt} />}
        </div>
        <ul className="features">
          {features.map((f) => (
            <li key={f.title}>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <header id="top" className="site-header">
        <div className="wrap">
          <Logo />
          <nav aria-label="Main">
            <a href="#office">Offices</a>
            <a href="#college">Colleges</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="wrap">
            <div className="hero-text">
              <h1>Simple software for offices and colleges</h1>
              <p className="lead">
                We make Kaarya, a private app that keeps everyone&rsquo;s work in one place and runs on your own network.
              </p>
              <div className="actions">
                <a className="button" href="#office">See the products</a>
                <a className="text-link" href="#contact">Talk to us</a>
              </div>
            </div>
            <div className="hero-shots">
              <Image className="screen" src={officeDashboard} alt="Kaarya's office dashboard with task counts, a 30-day trend and priorities" preload />
              <Image className="phone" src={officePhone} alt="An employee's own tasks in Kaarya on a phone" preload />
            </div>
          </div>
        </section>

        {products.map((p) => (
          <ProductSection key={p.id} product={p} />
        ))}

        <section className="band basics" aria-labelledby="basics-title">
          <div className="wrap">
            <h2 id="basics-title">Both versions work the same way</h2>
            <dl>
              {basics.map((b) => (
                <div key={b.title}>
                  <dt>{b.title}</dt>
                  <dd>{b.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="contact" className="band contact" aria-labelledby="contact-title">
          <div className="wrap">
            <div>
              <h2 id="contact-title">Want Kaarya at your place?</h2>
              <p className="lead">Tell us about your office or college and how many people would use it.</p>
            </div>
            <div>
              <a className="button" href={`mailto:${company.email}?subject=${encodeURIComponent("Kaarya enquiry")}`}>Email us</a>
              <p className="email">{company.email}</p>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <p>&copy; 2026 {company.name}</p>
          <p>Screens show the demos, with sample data.</p>
        </div>
      </footer>
    </>
  );
}
