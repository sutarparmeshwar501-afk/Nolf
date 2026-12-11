import type { Metadata } from "next";
import type { RowDataPacket } from "mysql2";
import { PageIntro } from "@/components/page-intro";
import { db } from "@/lib/db";

export const metadata: Metadata = {
  title: "Careers",
  description: "Explore confirmed career opportunities at Nolf.",
};
export const dynamic = "force-dynamic";

interface PublicJob extends RowDataPacket {
  id: number; title: string; department: string | null; location: string | null;
  employment_type: "full_time" | "part_time" | "contract" | "internship";
  workplace: "remote" | "hybrid" | "on_site"; description: string;
  requirements: string | null; application_url: string | null; published_at: Date | null;
}
const employmentLabels = { full_time: "Full-time", part_time: "Part-time", contract: "Contract", internship: "Internship" } as const;
const workplaceLabels = { remote: "Remote", hybrid: "Hybrid", on_site: "On-site" } as const;

export default async function CareersPage() {
  let jobs: PublicJob[] = [];
  let unavailable = false;
  try {
    const [rows] = await db.execute<PublicJob[]>(
      `SELECT id, title, department, location, employment_type, workplace,
              description, requirements, application_url, published_at
       FROM career_jobs
       WHERE status = 'published' AND published_at IS NOT NULL AND published_at <= NOW()
       ORDER BY published_at DESC, id DESC LIMIT 50`
    );
    jobs = rows;
  } catch (error) {
    console.error("Public careers loading failed:", error);
    unavailable = true;
  }

  return <PageIntro eyebrow="Careers" title="Work worth thinking about." summary="A place for confirmed career opportunities from Nolf.">
    {unavailable ? <div className="max-w-3xl border-l border-line pl-5 sm:pl-7"><p className="eyebrow">Careers temporarily unavailable</p><p className="mt-3 text-base leading-7 text-neutral-600 sm:text-lg">Career listings are temporarily unavailable. Please check back later.</p></div>
      : jobs.length === 0 ? <div className="max-w-3xl border-l border-line pl-5 sm:pl-7"><p className="eyebrow">Career information</p><p className="mt-3 text-base leading-7 text-neutral-600 sm:text-lg">There are no open positions listed at the moment. Please check back for confirmed opportunities.</p></div>
      : <div className="grid gap-5">{jobs.map((job) => <article key={job.id} className="rounded-xl border border-line bg-white p-5 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4"><div><h2 className="text-xl font-semibold tracking-tight sm:text-2xl">{job.title}</h2><div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm text-neutral-600">{job.department && <span>{job.department}</span>}{job.location && <span>{job.location}</span>}<span>{employmentLabels[job.employment_type]}</span><span>{workplaceLabels[job.workplace]}</span></div></div>{job.application_url && <a href={job.application_url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center rounded-lg bg-[#171717] px-4 text-sm font-medium text-white transition hover:bg-[#333]">Apply for this role</a>}</div>
        <div className="mt-6 whitespace-pre-wrap text-sm leading-7 text-neutral-700">{job.description}</div>
        {job.requirements && <div className="mt-6 border-t border-line pt-5"><h3 className="text-sm font-semibold">Requirements</h3><div className="mt-3 whitespace-pre-wrap text-sm leading-7 text-neutral-700">{job.requirements}</div></div>}
      </article>)}</div>}
  </PageIntro>;
}
