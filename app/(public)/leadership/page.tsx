import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Leadership",
  description:
    "Meet the founder of Nolf Technology and learn about the thinking and purpose behind the company.",
};

export default function LeadershipPage() {
  return (
    <main id="main-content">
      <section className="mx-auto w-full max-w-6xl px-6 pb-20 pt-16 md:px-10 md:pb-28 md:pt-24">
        <div className="border-b border-[#dedede] pb-10 md:pb-14">
          <p className="mb-6 text-xs font-medium uppercase tracking-[0.22em] text-[#777]">
            Nolf / Leadership
          </p>

          <h1 className="max-w-4xl text-5xl font-medium leading-[1.05] tracking-[-0.055em] text-[#111] md:text-7xl">
            Leadership with purpose.
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-[#666] md:text-lg">
            The people and principles shaping the direction of Nolf Technology.
          </p>
        </div>

        <section
          aria-labelledby="founder-heading"
          className="grid gap-10 border-b border-[#dedede] py-14 md:grid-cols-[0.9fr_1.1fr] md:gap-20 md:py-20"
        >
          <div className="relative aspect-square w-full max-w-[440px] overflow-hidden bg-[#f5f5f5]">
            <Image
              src="/images/parmeshwar-sutar.jpg"
              alt="Parmeshwar Sutar, Founder of Nolf"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 440px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col justify-center">
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-[#777]">
              Founder
            </p>

            <h2
              id="founder-heading"
              className="text-4xl font-medium tracking-[-0.045em] text-[#111] md:text-5xl"
            >
              Parmeshwar Sutar
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-[#555]">
              Parmeshwar Sutar is the founder of Nolf Technology. His direction
              for the company is rooted in independent thinking, thoughtful
              technology, and building digital products with a clear purpose.
            </p>

            <p className="mt-5 max-w-xl text-base leading-8 text-[#555]">
              He believes technology should be built with intention — focused
              on solving meaningful problems and creating products that can
              grow with the people who use them.
            </p>

            <div className="mt-9">
              <Link
                href="https://indlop.com/parmeshwar/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center border-b border-[#111] pb-1 text-sm font-medium text-[#111] transition-opacity hover:opacity-60"
              >
                Official profile ↗
              </Link>
            </div>
          </div>
        </section>

        <section className="grid gap-12 border-b border-[#dedede] py-14 md:grid-cols-2 md:gap-20 md:py-20">
          <div>
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-[#777]">
              Leadership perspective
            </p>

            <h2 className="max-w-md text-3xl font-medium leading-tight tracking-[-0.04em] text-[#111] md:text-4xl">
              Independent thinking. Thoughtful technology.
            </h2>
          </div>

          <div className="flex flex-col justify-center gap-5 text-base leading-8 text-[#555]">
            <p>
              Nolf is guided by a simple idea: technology should have a reason
              to exist. Every product should be shaped by clarity, usefulness,
              and a thoughtful understanding of the people it serves.
            </p>

            <p>
              This perspective influences how Nolf approaches its products,
              its technology, and the future it is working towards.
            </p>
          </div>
        </section>

        <section className="grid gap-8 py-14 md:grid-cols-[0.9fr_1.1fr] md:gap-20 md:py-20">
          <div>
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-[#777]">
              The vision
            </p>

            <h2 className="max-w-md text-3xl font-medium leading-tight tracking-[-0.04em] text-[#111] md:text-4xl">
              Building what comes next.
            </h2>
          </div>

          <div className="flex flex-col justify-center">
            <p className="max-w-xl text-base leading-8 text-[#555]">
              Nolf is being built as an independent technology company focused
              on creating digital products and experiences with long-term
              purpose. The ambition is to build technology that is useful,
              considered, and made to evolve.
            </p>

            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4 text-sm font-medium">
              <Link
                href="/about"
                className="border-b border-[#111] pb-1 text-[#111] hover:opacity-60"
              >
                About Nolf ↗
              </Link>

              <Link
                href="/products"
                className="border-b border-[#111] pb-1 text-[#111] hover:opacity-60"
              >
                Explore products ↗
              </Link>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}
