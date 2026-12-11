import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore Nolf products: INDlop, a social networking platform, and Nolf Link, a link management and monetization product.",
};

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="h-4 w-4 shrink-0"
    >
      <path
        d="M3.75 10h12.5m-5-5 5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}

const products = [
  {
    number: "01",
    category: "SOCIAL NETWORKING",
    name: "INDlop",
    description:
      "A social networking platform that enables people to share content and engage with their existing personal circles.",
    detail:
      "Built around personal connections, content sharing and social interaction.",
    url: "https://indlop.com",
    action: "Visit INDlop",
  },
  {
    number: "02",
    category: "LINK MANAGEMENT",
    name: "Nolf Link",
    description:
      "A link management platform for creating, managing and sharing short links, with monetization features.",
    detail:
      "Designed to make link management more useful through short-link tools and monetization capabilities.",
    url: "https://link.indlop.com",
    action: "Explore Nolf Link",
  },
];

export default function ProductsPage() {
  return (
    <PageIntro
      eyebrow="Products"
      title="Technology made into useful products."
      summary="Nolf develops independent digital products for different needs. Each product has its own identity, purpose and experience."
    >
      <div className="grid gap-10">
        {products.map((product) => (
          <article
            key={product.number}
            className="grid gap-5 border-y border-line py-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16"
          >
            <div>
              <p className="eyebrow">
                {product.number} / {product.category}
              </p>
            </div>

            <div>
              <h2 className="font-display text-5xl tracking-[-0.05em]">
                {product.name}
              </h2>

              <p className="mt-4 max-w-lg text-sm leading-7 text-neutral-700 sm:text-base">
                {product.description}
              </p>

              <p className="mt-3 max-w-lg text-sm leading-6 text-neutral-500">
                {product.detail}
              </p>

              <a
                href={product.url}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-7 inline-flex min-h-11 items-center gap-3 text-sm font-medium text-ink focus-visible:outline-offset-4"
              >
                {product.action} <ArrowIcon />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </PageIntro>
  );
}
