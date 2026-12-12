import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

const siteUrl = "https://nolf.in";
const pageUrl = `${siteUrl}/parmeshwar/`;
const founderImage = `${siteUrl}/images/parmeshwar-sutar.jpg`;

export const metadata: Metadata = {
  title: "Parmeshwar Sutar — Founder & Indian Technology Entrepreneur",
  description:
    "Official profile of Parmeshwar Sutar, Indian technology entrepreneur and founder of INDlop, associated with Nolf and its digital products.",
  alternates: { canonical: pageUrl },
  openGraph: {
    type: "profile",
    url: pageUrl,
    title: "Parmeshwar Sutar — Official Profile",
    description:
      "Indian technology entrepreneur and founder of INDlop.",
    images: [{ url: founderImage, width: 1040, height: 1040, alt: "Parmeshwar Sutar" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Parmeshwar Sutar — Official Profile",
    description: "Indian technology entrepreneur and founder of INDlop.",
    images: [founderImage],
    creator: "@heyparmeshwar",
  },
};

const personId = `${pageUrl}#person`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": personId,
      name: "Parmeshwar Sutar",
      url: pageUrl,
      image: founderImage,
      jobTitle: "Indian Technology Entrepreneur",
      description:
        "Indian technology entrepreneur and founder of INDlop, involved in building digital platforms and products.",
      birthPlace: {
        "@type": "Place",
        name: "Hadapsar, Pune, Maharashtra, India",
      },
      founderOf: [
        { "@type": "Organization", name: "INDlop", url: "https://indlop.com" },
        { "@type": "Organization", name: "Nolf", url: siteUrl },
      ],
      sameAs: [
        "https://indlop.com/parmeshwar/",
        "https://x.com/heyparmeshwar",
      ],
    },
    {
      "@type": "ProfilePage",
      "@id": `${pageUrl}#profile`,
      url: pageUrl,
      name: "Parmeshwar Sutar — Official Profile",
      mainEntity: { "@id": personId },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: founderImage,
        width: 1040,
        height: 1040,
      },
    },
  ],
};

const projects = [
  {
    label: "Social networking platform",
    name: "INDlop",
    description:
      "A social networking platform designed to help people connect and share content.",
    href: "https://indlop.com",
    action: "Official website",
  },
  {
    label: "Technology brand",
    name: "Nolf",
    description:
      "A technology brand focused on developing digital products and online tools.",
    href: "https://nolf.in",
    action: "Official website",
  },
  {
    label: "Link management product",
    name: "Nolf Link",
    description:
      "A link management platform offering short links, QR codes and audience analytics.",
    href: "https://link.indlop.com",
    action: "Visit platform",
  },
  {
    label: "Support resource",
    name: "INDlop Support",
    description:
      "A help centre providing product guidance, help articles and support resources.",
    href: "https://support.indlop.com",
    action: "Visit help centre",
  },
];

const facts = [
  ["Profession", "Technology entrepreneur"],
  ["Known for", "Founder of INDlop"],
  ["Associated with", "Nolf Technology"],
  ["Based in", "Pune, Maharashtra, India"],
  ["Education", "Information technology studies, Pune"],
  ["Public profile", "indlop.com/parmeshwar"],
];

export default function ParmeshwarProfilePage() {
  const jsonLd = JSON.stringify(structuredData).replace(/</g, "\\u003c");

  return (
    <main id="main-content" className="bg-white text-[#1c1e21]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />

      <div className="mx-auto w-full max-w-[1120px] px-6 md:px-10">
        <div className="border-b border-[#e5e5e5] py-4">
          <p className="text-sm font-semibold tracking-tight text-[#555]">
            Nolf <span className="px-2 text-[#aaa]">/</span> Founder profile
          </p>
        </div>

        <section className="grid items-center gap-9 py-12 md:grid-cols-[280px_1fr] md:gap-14 md:py-20">
          <div className="relative aspect-[1/1.12] w-full max-w-[340px] overflow-hidden rounded-xl bg-[#edf0f2]">
            <Image
              src="/images/parmeshwar-sutar.jpg"
              alt="Parmeshwar Sutar, Indian technology entrepreneur and founder of INDlop"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 280px"
              className="object-cover object-top"
            />
          </div>

          <div>
            <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#777]">
              Personal profile
            </p>
            <h1 className="text-5xl font-semibold leading-[1.02] tracking-[-0.055em] md:text-7xl">
              Parmeshwar
              <br />
              Sutar
            </h1>
            <p className="mt-5 text-base leading-7 text-[#65676b] md:text-lg">
              Indian Technology Entrepreneur
              <span className="mx-2 text-[#bbb]">·</span>
              Founder of INDlop
            </p>

            <p className="mt-7 max-w-2xl text-base leading-8 text-[#45474a]">
              Parmeshwar Sutar is an Indian technology entrepreneur and the
              founder of INDlop. His work is focused on developing digital
              platforms, online products and technology-led experiences.
              He is also associated with the Nolf technology brand and its
              digital products.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="https://x.com/heyparmeshwar"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#dedede] px-5 py-3 text-sm font-semibold transition-colors hover:border-black hover:bg-[#f7f7f7]"
              >
                X · @heyparmeshwar ↗
              </Link>
              <Link
                href="https://indlop.com/parmeshwar/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#dedede] px-5 py-3 text-sm font-semibold transition-colors hover:border-black hover:bg-[#f7f7f7]"
              >
                INDlop profile ↗
              </Link>
            </div>
          </div>
        </section>

        <div className="grid gap-12 border-t border-[#e5e5e5] py-12 md:grid-cols-[minmax(0,1fr)_270px] md:gap-14 md:py-16">
          <div className="min-w-0">
            <section className="pb-12">
              <div className="mb-6">
                <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#777]">
                  01 / Introduction
                </p>
                <h2 className="text-3xl font-semibold tracking-[-0.04em] md:text-4xl">
                  Professional identity
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-7 text-[#777]">
                  An overview of his professional identity and areas of work.
                </p>
              </div>
              <div className="space-y-5 text-[15px] leading-8 text-[#45474a]">
                <p>
                  Parmeshwar Sutar is an Indian technology entrepreneur known
                  for founding INDlop, a social networking platform. His
                  professional interests include technology, entrepreneurship
                  and digital product development.
                </p>
                <p>
                  Through his work with INDlop and Nolf, he is involved in
                  building and developing online platforms and digital tools.
                </p>
              </div>
            </section>

            <section className="border-t border-[#e5e5e5] py-12">
              <div className="mb-6">
                <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#777]">
                  02 / Education
                </p>
                <h2 className="text-3xl font-semibold tracking-[-0.04em] md:text-4xl">
                  Academic background
                </h2>
                <p className="mt-3 text-sm leading-7 text-[#777]">
                  Educational background and academic experience.
                </p>
              </div>
              <div className="space-y-5 text-[15px] leading-8 text-[#45474a]">
                <p>
                  Sutar completed his schooling in Manakeshwar, Dharashiv
                  district, Maharashtra.
                </p>
                <p>
                  After completing his 12th standard, he joined an information
                  technology college in Pune, Maharashtra.
                </p>
              </div>
            </section>

            <section className="border-t border-[#e5e5e5] py-12">
              <div className="mb-6">
                <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#777]">
                  03 / Professional career
                </p>
                <h2 className="text-3xl font-semibold tracking-[-0.04em] md:text-4xl">
                  Building digital platforms
                </h2>
                <p className="mt-3 text-sm leading-7 text-[#777]">
                  Technology, products and internet-based platforms.
                </p>
              </div>
              <div className="space-y-5 text-[15px] leading-8 text-[#45474a]">
                <p>
                  Sutar's professional focus is on developing digital products
                  and internet-based platforms. His work includes social
                  networking, link management and supporting digital services.
                </p>
                <p>
                  As the founder of INDlop, he is associated with the
                  development of a social networking platform designed to
                  help people connect and share content.
                </p>
                <p>
                  His work also extends to Nolf, a technology brand associated
                  with digital products and online tools.
                </p>
              </div>
            </section>

            <section className="border-t border-[#e5e5e5] py-12">
              <div className="mb-7">
                <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#777]">
                  04 / Companies & ventures
                </p>
                <h2 className="text-3xl font-semibold tracking-[-0.04em] md:text-4xl">
                  Work and products
                </h2>
                <p className="mt-3 text-sm leading-7 text-[#777]">
                  Digital platforms and products associated with his
                  professional work.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {projects.map((project) => (
                  <Link
                    key={project.name}
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[190px] flex-col rounded-xl border border-[#e5e5e5] p-6 transition-all hover:-translate-y-1 hover:border-[#aaa] hover:bg-[#fafafa]"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#888]">
                      {project.label}
                    </span>
                    <h3 className="mt-4 text-2xl font-semibold tracking-tight">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#65676b]">
                      {project.description}
                    </p>
                    <span className="mt-auto pt-5 text-xs font-semibold text-[#222]">
                      {project.action} ↗
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            <section className="border-t border-[#e5e5e5] py-12">
              <div className="mb-6">
                <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#777]">
                  05 / Work & contributions
                </p>
                <h2 className="text-3xl font-semibold tracking-[-0.04em] md:text-4xl">
                  Areas of focus
                </h2>
              </div>
              <div className="space-y-5 text-[15px] leading-8 text-[#45474a]">
                <p>
                  His work is centred on independent digital product
                  development, social networking and online tools. Through
                  INDlop and Nolf-related projects, he is involved in building
                  services for internet users.
                </p>
              </div>
            </section>

            <section className="border-t border-[#e5e5e5] py-12">
              <div className="mb-6">
                <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#777]">
                  06 / Online presence
                </p>
                <h2 className="text-3xl font-semibold tracking-[-0.04em] md:text-4xl">
                  Official links
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {[
                  ["X · @heyparmeshwar", "https://x.com/heyparmeshwar"],
                  ["INDlop", "https://indlop.com"],
                  ["Nolf", "https://nolf.in"],
                ].map(([label, href]) => (
                  <Link
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-[#dedede] px-5 py-3 text-sm font-semibold hover:border-black"
                  >
                    {label} ↗
                  </Link>
                ))}
              </div>
            </section>
          </div>

          <aside className="md:sticky md:top-24 md:self-start">
            <div className="overflow-hidden rounded-xl border border-[#e5e5e5]">
              <div className="border-b border-[#e5e5e5] bg-[#f5f6f7] px-5 py-4 text-sm font-bold">
                At a glance
              </div>
              {facts.map(([label, value]) => (
                <div
                  key={label}
                  className="grid grid-cols-[100px_1fr] gap-3 border-b border-[#eee] px-4 py-4 text-xs leading-5 last:border-0"
                >
                  <span className="font-semibold text-[#777]">{label}</span>
                  <span className="break-words text-[#222]">{value}</span>
                </div>
              ))}
              <div className="border-t border-[#e5e5e5] p-4">
                <Link
                  href="https://indlop.com/parmeshwar/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold underline underline-offset-4"
                >
                  View INDlop profile ↗
                </Link>
              </div>
            </div>
          </aside>
        </div>

        <section className="my-8 bg-[#f1f4f6] px-6 py-14 text-center md:my-12 md:px-16 md:py-20">
          <div className="mx-auto max-w-3xl">
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#777]">
              Nolf / INDlop
            </p>
            <h2 className="text-3xl font-semibold tracking-[-0.045em] md:text-4xl">
              Building digital experiences.
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#65676b] md:text-base">
              His work brings together social networking, digital products
              and online tools through INDlop and Nolf-related projects.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
