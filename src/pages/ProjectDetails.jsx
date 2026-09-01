import { Link, useParams } from "react-router-dom";
import { getProject } from "../data/projects";

function MetaIcon({ type }) {
  const paths = {
    pin: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
    calendar: "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z",
    users: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
  };
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="#737373"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 flex-shrink-0"
    >
      <path d={paths[type]} />
    </svg>
  );
}

export default function ProjectDetails() {
  const { id } = useParams();
  const project = getProject(id);

  if (!project) {
    return (
      <div className="mx-auto max-w-[1440px] px-6 py-32 text-center sm:px-10 lg:px-[126px]">
        <h1 className="font-outfit text-[36px] font-bold text-black sm:text-[48px]">
          Project not found
        </h1>
        <Link
          to="/our-work"
          className="mt-6 inline-block rounded-lg bg-black px-6 py-2.5 font-inter text-sm font-semibold text-white hover:opacity-90"
        >
          Back to Projects
        </Link>
      </div>
    );
  }

  const percentFunded = Math.min(
    100,
    Math.round((project.budget.raised / project.budget.goal) * 100)
  );

  return (
    <div className="bg-white">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-[1440px] px-6 pt-8 sm:px-10 lg:px-[126px]">
        <Link
          to="/our-work"
          className="flex w-fit items-center gap-1.5 font-inter text-[16px] text-[#737373] hover:text-black"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
          Back to Projects
        </Link>
      </div>

      {/* Hero */}
      <section className="mx-auto max-w-[1440px] px-6 py-10 sm:px-10 lg:px-[126px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-[#f3f4f6] px-2.5 py-0.5 font-inter text-[12px] font-semibold text-[#1e2939]">
                {project.status}
              </span>
              <span className="rounded-full bg-white px-3 py-1 font-inter text-[12px] font-semibold capitalize text-[#0a0a0a] ring-1 ring-black/10">
                {project.category}
              </span>
            </div>
            <h1 className="mt-4 font-outfit text-[36px] font-bold text-[#0a0a0a] sm:text-[48px]">
              {project.title}
            </h1>
            <p className="mt-4 font-inter text-[18px] leading-relaxed text-[#737373]">
              {project.fullDescription}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-8">
              <div className="flex items-center gap-2">
                <MetaIcon type="pin" />
                <span className="font-inter text-[14px] text-[#737373]">
                  {project.location}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <MetaIcon type="calendar" />
                <span className="font-inter text-[14px] text-[#737373]">
                  {project.date}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <MetaIcon type="users" />
                <span className="font-inter text-[14px] text-[#737373]">
                  {project.people}
                </span>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/donate"
                className="rounded-[8px] bg-[#171717] px-6 py-2.5 font-inter text-sm font-medium text-[#fafafa] hover:opacity-90"
              >
                Support This Project
              </Link>
              <button
                type="button"
                className="rounded-[8px] border border-[#e5e5e5] bg-white px-6 py-2.5 font-inter text-sm font-medium text-[#0a0a0a] hover:bg-black/5"
              >
                Share Project
              </button>
            </div>
          </div>
          <div className="overflow-hidden rounded-tr-[30px] rounded-bl-[30px]">
            <img
              src={project.hero}
              alt={project.title}
              className="h-[320px] w-full object-cover sm:h-[458px]"
            />
          </div>
        </div>
      </section>

      {/* Project Gallery */}
      <section className="mx-auto max-w-[1440px] px-6 py-12 sm:px-10 lg:px-[126px]">
        <h2 className="font-outfit text-[26px] font-bold text-[#0a0a0a] sm:text-[30px]">
          Project Gallery
        </h2>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {project.gallery.map((src, i) => (
            <div key={i} className="overflow-hidden rounded-[10px]">
              <img
                src={src}
                alt={`${project.shortTitle} gallery ${i + 1}`}
                className="h-[160px] w-full object-cover sm:h-[256px]"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Objectives, Achievements & Budget */}
      <section className="mx-auto max-w-[1440px] px-6 py-12 sm:px-10 lg:px-[126px]">
        <h2 className="font-outfit text-[26px] font-bold text-[#0a0a0a] sm:text-[30px]">
          Objectives, Achievements & Budget
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="flex flex-col gap-8">
            <div className="rounded-[14px] border border-[#e5e5e5] bg-white p-6 shadow-sm">
              <p className="font-outfit text-[20px] font-semibold text-[#0a0a0a]">
                Project Objectives
              </p>
              <ul className="mt-4 flex flex-col gap-3">
                {project.objectives.map((o) => (
                  <li key={o} className="flex items-start gap-3">
                    <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-black" />
                    <span className="font-inter text-[16px] text-[#737373]">
                      {o}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[14px] border border-[#e5e5e5] bg-white p-6 shadow-sm">
              <p className="font-outfit text-[20px] font-semibold text-[#0a0a0a]">
                Key Achievements
              </p>
              <ul className="mt-4 flex flex-col gap-3">
                {project.achievements.map((a) => (
                  <li key={a} className="flex items-start gap-3">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#16a34a"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mt-0.5 h-4 w-4 flex-shrink-0"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    <span className="font-inter text-[16px] text-[#737373]">
                      {a}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-[14px] border border-[#e5e5e5] bg-white p-6 shadow-sm">
            <p className="font-outfit text-[20px] font-semibold text-[#0a0a0a]">
              Budget Overview
            </p>
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <span className="font-inter text-[14px] text-[#737373]">
                  Funding Progress
                </span>
                <span className="font-inter text-[14px] font-medium text-[#0a0a0a]">
                  ${project.budget.raised.toLocaleString()} / $
                  {project.budget.goal.toLocaleString()}
                </span>
              </div>
              <div className="mt-2 h-3 w-full rounded-full bg-[#e5e7eb]">
                <div
                  className="h-3 rounded-full bg-black"
                  style={{ width: `${percentFunded}%` }}
                />
              </div>
              <p className="mt-1 text-right font-inter text-[14px] text-[#737373]">
                {percentFunded}% funded
              </p>
            </div>
            <div className="mt-6 flex flex-col gap-3 border-t border-[#e5e5e5] pt-6">
              <p className="font-inter text-[16px] font-medium text-[#0a0a0a]">
                Budget Breakdown
              </p>
              {project.budget.breakdown.map((b) => (
                <div key={b.label} className="flex items-center justify-between">
                  <span className="font-inter text-[14px] text-[#737373]">
                    {b.label}
                  </span>
                  <span className="font-inter text-[14px] font-medium text-[#0a0a0a]">
                    ${b.amount.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Support This Project CTA */}
      <section className="px-6 py-16 text-center sm:px-10">
        <h2 className="font-outfit text-[26px] font-bold text-[#0a0a0a] sm:text-[30px]">
          Support This Project
        </h2>
        <p className="mx-auto mt-3 max-w-2xl font-inter text-[16px] leading-relaxed text-[#737373]">
          Your contribution can help us expand this project and reach even
          more children and families in need. Every donation makes a direct
          impact on the lives of those we serve.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/donate"
            className="rounded-[8px] bg-[#171717] px-6 py-2.5 font-inter text-sm font-medium text-[#fafafa] hover:opacity-90"
          >
            Donate to This Project
          </Link>
          <button
            type="button"
            className="rounded-[8px] border border-[#e5e5e5] bg-white px-6 py-2.5 font-inter text-sm font-medium text-[#0a0a0a] hover:bg-black/5"
          >
            Download Report
          </button>
          <Link
            to="/volunteer"
            className="rounded-[8px] border border-[#e5e5e5] bg-white px-6 py-2.5 font-inter text-sm font-medium text-[#0a0a0a] hover:bg-black/5"
          >
            Volunteer With Us
          </Link>
        </div>
      </section>
    </div>
  );
}
