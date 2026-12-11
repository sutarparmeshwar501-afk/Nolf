import Link from "next/link";

const groups = [
  {
    title: "Company",
    links: [
      { label: "About Nolf", href: "/about" },
      { label: "Leadership", href: "/leadership" },
      { label: "Technology", href: "/technology" },
      { label: "Newsroom", href: "/newsroom" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    title: "Products",
    links: [
      { label: "Our products", href: "/products" },
      { label: "INDlop", href: "https://indlop.com", external: true },
      { label: "Nolf Link", href: "https://link.indlop.com", external: true },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "/privacy-policy" },
      { label: "Terms of service", href: "/terms-of-service" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-top">
          <div className="footer-brand-block">
            <Link href="/" className="site-brand" aria-label="Nolf home">

              <span>NOLF</span>
            </Link>
            <p className="footer-brand-copy">
              Independent thinking. Thoughtful technology. Digital products
              built with purpose.
            </p>
          </div>

          {groups.map((group) => (
            <div className="footer-column" key={group.title}>
              <h3>{group.title}</h3>
              {group.links.map((link) =>
                "external" in link && link.external ? (
                  <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                    {link.label} ↗
                  </a>
                ) : (
                  <Link key={link.href} href={link.href}>{link.label}</Link>
                )
              )}
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Nolf. Built to be owned.</span>
          <span>INDEPENDENT TECHNOLOGY COMPANY</span>
        </div>
      </div>
    </footer>
  );
}
