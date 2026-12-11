import type { Metadata } from "next";
import type { RowDataPacket } from "mysql2";
import { db } from "@/lib/db";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = {
  title: "Newsroom",
  description: "News, announcements and updates from Nolf.",
};

export const dynamic = "force-dynamic";

interface NewsroomArticle extends RowDataPacket {
  id: number;
  title: string;
  slug: string;
  summary: string | null;
  content: string;
  featured_image_url: string | null;
  published_at: Date | null;
  meta_title: string | null;
  meta_description: string | null;
}

function formatDate(value: Date | null) {
  if (!value) return "";
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

export default async function NewsroomPage() {
  let articles: NewsroomArticle[] = [];

  try {
    const [rows] = await db.execute<NewsroomArticle[]>(
      `SELECT id, title, slug, summary, content, featured_image_url,
              published_at, meta_title, meta_description
       FROM newsroom_articles
       WHERE status = 'published'
         AND published_at IS NOT NULL
         AND published_at <= NOW()
       ORDER BY published_at DESC, id DESC
       LIMIT 50`
    );

    articles = rows;
  } catch (error) {
    console.error("Public newsroom query failed:", error);
  }

  return (
    <PageIntro
      eyebrow="Newsroom"
      title="News, when there is something to share."
      summary="Announcements, news and updates from Nolf."
    >
      {articles.length === 0 ? (
        <div className="max-w-3xl border-l border-line pl-5 sm:pl-7">
          <p className="eyebrow">Newsroom updates</p>
          <p className="mt-3 text-base leading-7 text-neutral-600 sm:text-lg">
            There are no published announcements at the moment. Please check
            back for confirmed Nolf news and updates.
          </p>
        </div>
      ) : (
        <div className="space-y-12">
          {articles.map((article) => (
            <article
              key={article.id}
              id={article.slug}
              className="grid gap-6 border-b border-line pb-12 last:border-b-0"
            >
              {article.featured_image_url && (
                <div className="overflow-hidden rounded-xl bg-neutral-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={article.featured_image_url}
                    alt=""
                    loading="lazy"
                    className="max-h-[480px] w-full object-cover"
                  />
                </div>
              )}

              <div className="max-w-4xl">
                {article.published_at && (
                  <p className="eyebrow">{formatDate(article.published_at)}</p>
                )}
                <h2 className="mt-3 font-display text-3xl leading-tight tracking-[-0.04em] text-ink sm:text-4xl">
                  {article.title}
                </h2>

                {article.summary && (
                  <p className="mt-4 text-lg leading-8 text-neutral-600">
                    {article.summary}
                  </p>
                )}

                <div className="mt-7 whitespace-pre-wrap break-words text-base leading-8 text-neutral-700">
                  {article.content}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </PageIntro>
  );
}
