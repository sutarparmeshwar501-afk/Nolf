import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowUpRight,
  MoveUpRight,
  Layers3,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Nolf — Independent Technology Company",
  description:
    "Nolf is an independent technology company building digital products, including INDlop, a social networking platform, and Nolf Link, a link management and monetization product.",
};

const principles = [
  {
    number: "01",
    title: "Clarity over noise",
    description:
      "We look for the real problem, remove unnecessary complexity and make technology easier to use.",
    icon: Sparkles,
  },
  {
    number: "02",
    title: "Built to be useful",
    description:
      "A product should earn its place in someone's day. Utility, accessibility and thoughtful details come first.",
    icon: Layers3,
  },
  {
    number: "03",
    title: "Made to keep moving",
    description:
      "We build with a long view: learning, improving and creating room for what comes next.",
    icon: MoveUpRight,
  },
];

const focusAreas = [
  { number: "01", name: "Digital products", detail: "Ideas shaped into useful experiences" },
  { number: "02", name: "Connected experiences", detail: "Technology that brings people together" },
  { number: "03", name: "Independent thinking", detail: "A deliberate approach to building" },
];

export default function HomePage() {
  return (
    <main className="nolf-home">
      <section className="hero-shell">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-inner">
          <div className="hero-topline">
            <span className="signal-dot" />
            <span>Independent technology company</span>
            <span className="hero-topline-year">EST. 2026</span>
          </div>

          <div className="hero-content">
            <p className="hero-index">NOLF / TECHNOLOGY / 001</p>
            <h1>
              Technology,
              <br />
              with <span>intention.</span>
            </h1>
            <div className="hero-bottom">
              <p className="hero-description">
                We create digital products shaped by clear thinking,
                useful design and the belief that better technology
                should move life forward.
              </p>
              <Link href="/products" className="hero-link">
                Explore our work
                <ArrowUpRight size={17} strokeWidth={1.8} />
              </Link>
            </div>
          </div>

          <div className="hero-foot">
            <span>INDEPENDENT BY NATURE</span>
            <span>BUILT FOR WHAT&apos;S NEXT</span>
            <span className="hero-scroll">
              SCROLL TO EXPLORE <ArrowDownRight size={14} />
            </span>
          </div>
        </div>
      </section>

      <section className="intro-section section-wrap">
        <div className="section-kicker">
          <span>01</span>
          <span>THE NOLF POINT OF VIEW</span>
        </div>
        <div className="intro-copy">
          <h2>
            The future isn&apos;t a finished destination.
            <span> It&apos;s something we make.</span>
          </h2>
          <div className="intro-aside">
            <p>
              Nolf is an independent technology company that creates and
              develops digital products. Its portfolio includes INDlop, a
              social networking platform, and Nolf Link, a link management
              product with monetization features.
            </p>
            <Link href="/about" className="underlined-link">
              More about Nolf <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="product-section">
        <div className="section-wrap">
          <div className="section-heading-row">
            <div className="section-kicker section-kicker-light">
              <span>02</span>
              <span>OUR PRODUCT PORTFOLIO</span>
            </div>
            <span className="section-side-note">IDEAS, MADE REAL.</span>
          </div>

          <div className="product-feature">
            <div className="product-copy">
              <div className="product-label">
                <span className="product-live-dot" />
                SOCIAL NETWORKING / 001
              </div>
              <h2>Meet <span>INDlop.</span></h2>
              <p className="product-lead">
                A social networking platform for sharing content and
                engaging with the people in your personal circles.
              </p>
              <p className="product-detail">
                INDlop is a Nolf product built around personal connections,
                content sharing and interaction within existing social circles.
              </p>
              <a
                href="https://indlop.com"
                target="_blank"
                rel="noopener noreferrer"
                className="product-cta"
              >
                Discover INDlop <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="product-art" aria-label="INDlop product identity">
              <div className="art-topline">
                <span>INDLOP / 001</span>
                <span>BY NOLF</span>
              </div>
              <div className="art-mark">
                <span>i</span>
              </div>
              <div className="art-bottomline">
                <span>YOUR WORLD. YOUR CIRCLE.</span>
                <span>INDLOP.COM ↗</span>
              </div>
              <div className="art-coordinate">18° 31&apos; N / 73° 51&apos; E</div>
            </div>
          </div>

          <div className="product-feature">
            <div className="product-copy">
              <div className="product-label">
                <span className="product-live-dot" />
                LINK MANAGEMENT / 002
              </div>
              <h2>Meet <span>Nolf Link.</span></h2>
              <p className="product-lead">
                A smarter way to create, manage and share short links.
              </p>
              <p className="product-detail">
                Nolf Link is a link management product with monetization
                features, bringing short-link tools and link performance
                management into one platform.
              </p>
              <a
                href="https://link.indlop.com"
                target="_blank"
                rel="noopener noreferrer"
                className="product-cta"
              >
                Explore Nolf Link <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="product-art" aria-label="Nolf Link product identity">
              <div className="art-topline">
                <span>NOLF LINK / 002</span>
                <span>BY NOLF</span>
              </div>
              <div className="art-mark">
                <span>↗</span>
              </div>
              <div className="art-bottomline">
                <span>LINKS. MADE USEFUL.</span>
                <span>LINK.INDLOP.COM ↗</span>
              </div>
              <div className="art-coordinate">NOLF / LINK SYSTEM</div>
            </div>
          </div>

          <div className="product-foot">
            <span>ONE PRODUCT AT A TIME. BUILT WITH PURPOSE.</span>
            <Link href="/products" className="light-link">
              View product portfolio <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="approach-section section-wrap">
        <div className="section-kicker">
          <span>03</span>
          <span>HOW WE THINK</span>
        </div>
        <div className="approach-layout">
          <div className="approach-heading">
            <p className="mini-label">A FEW THINGS WE BELIEVE</p>
            <h2>
              Good technology
              <br />
              starts with <span>good thinking.</span>
            </h2>
            <Link href="/technology" className="underlined-link">
              Explore our approach <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="principle-list">
            {principles.map((principle) => {
              const Icon = principle.icon;
              return (
                <article className="principle-row" key={principle.number}>
                  <span className="principle-number">{principle.number}</span>
                  <div className="principle-main">
                    <div className="principle-title">
                      <Icon size={17} strokeWidth={1.6} />
                      <h3>{principle.title}</h3>
                    </div>
                    <p>{principle.description}</p>
                  </div>
                  <ArrowUpRight className="principle-arrow" size={17} />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="focus-section">
        <div className="section-wrap">
          <div className="section-kicker">
            <span>04</span>
            <span>WHERE WE FOCUS</span>
          </div>
          <div className="focus-heading">
            <h2>Small details.<br /><span>Long-term thinking.</span></h2>
            <p>
              We are building a technology company one considered step
              at a time. These are the ideas that guide our work.
            </p>
          </div>
          <div className="focus-list">
            {focusAreas.map((item) => (
              <div className="focus-item" key={item.number}>
                <span>{item.number}</span>
                <h3>{item.name}</h3>
                <p>{item.detail}</p>
                <ArrowUpRight size={17} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="closing-section">
        <div className="section-wrap closing-inner">
          <div className="section-kicker section-kicker-light">
            <span>05</span>
            <span>START A CONVERSATION</span>
          </div>
          <div className="closing-content">
            <p className="mini-label">HAVE SOMETHING IN MIND?</p>
            <h2>
              Let&apos;s make
              <br />
              <span>something matter.</span>
            </h2>
            <Link href="/contact" className="closing-cta">
              Talk to Nolf <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="closing-foot">
            <span>NOLF / INDEPENDENT TECHNOLOGY</span>
            <span>THE NEXT CHAPTER IS IN PROGRESS.</span>
          </div>
        </div>
      </section>
    </main>
  );
}
