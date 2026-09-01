import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";

const tags = ["All Projects", "Education", "Health", "Nutrition", "Shelter"];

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
      className="h-4 w-4 flex-shrink-0"
    >
      <path d={paths[type]} />
    </svg>
  );
}

const stats = [
  { value: "1,375", label: "Children Helped" },
  { value: "6", label: "Active Projects" },
  { value: "12", label: "Communities Reached" },
  { value: "3", label: "Years of Service" },
];

export default function OurWork() {
  const [search, setSearch] = useState("");
  const [tag, setTag] = useState("All Projects");

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesTag = tag === "All Projects" || p.category === tag;
      const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
      return matchesTag && matchesSearch;
    });
  }, [search, tag]);

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-100 via-gray-50 to-white px-6 py-16 text-center sm:px-10 lg:px-[192px]">
        <h1 className="font-outfit text-[36px] font-bold text-[#0a0a0a] sm:text-[48px]">
          Our Projects in Nepal
        </h1>
        <p className="mx-auto mt-4 max-w-2xl font-inter text-[18px] leading-relaxed text-[#737373]">
          Discover the impact we're making in communities across Nepal. Each
          project focuses on improving the lives of children and families
          through education, healthcare, nutrition, and sustainable
          development.
        </p>
        <div className="relative mx-auto mt-8 flex max-w-[448px] items-center gap-2">
          <div className="relative flex-1">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="rgba(10,10,10,0.5)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects..."
              className="w-full rounded-[10px] border border-[#e5e5e5] py-2.5 pl-10 pr-4 font-inter text-[16px] text-[#0a0a0a] outline-none focus:border-black"
            />
          </div>
        </div>
      </section>

      {/* Filter by tag */}
      <div className="border-b border-[#e5e5e5] px-6 py-6 sm:px-10 lg:px-[208px]">
        <div className="flex flex-wrap justify-center gap-3">
          {tags.map((t) => (
            <button
              key={t}
              onClick={() => setTag(t)}
              className={`rounded-full px-3 py-1 font-inter text-[12px] font-semibold transition-colors ${
                tag === t
                  ? "bg-[#171717] text-[#fafafa]"
                  : "border border-[#e5e5e5] text-[#0a0a0a] hover:bg-black/5"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Project listing */}
      <section className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 lg:px-[126px]">
        {filtered.length === 0 ? (
          <p className="py-16 text-center font-inter text-black/60">
            No projects match your search.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <div
                key={project.id}
                className="flex flex-col overflow-hidden rounded-[10px] border border-black/10 bg-white shadow-[0px_4px_4px_0px_rgba(0,0,0,0.1)]"
              >
                <div className="relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-[192px] w-full object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 font-inter text-[12px] font-semibold capitalize text-[#0a0a0a]">
                    {project.category}
                  </span>
                  <span className="absolute right-3 top-3 rounded-full bg-[#f3f4f6] px-2.5 py-0.5 font-inter text-[12px] font-semibold text-[#1e2939]">
                    {project.status}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-outfit text-[18px] font-semibold text-[#0a0a0a]">
                    {project.shortTitle}
                  </p>
                  <p className="mt-2 font-inter text-[14px] leading-relaxed text-[#737373]">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-col gap-2">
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
                  <Link
                    to={`/our-work/${project.id}`}
                    className="mt-6 rounded-[8px] bg-[#171717] px-4 py-2 text-center font-inter text-[14px] font-medium text-[#fafafa] hover:opacity-90"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Impact stats */}
      <section className="bg-gradient-to-r from-[#f3f4f6] to-[#e5e7eb] px-6 py-16 sm:px-10 lg:px-[192px]">
        <div className="text-center">
          <h2 className="font-outfit text-[26px] font-bold text-[#0a0a0a] sm:text-[30px]">
            Our Impact So Far
          </h2>
          <p className="mx-auto mt-3 max-w-2xl font-inter text-[16px] text-[#737373]">
            Together, we're making a real difference in the lives of children
            and families across Nepal.
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-10 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-outfit text-[32px] font-bold text-black sm:text-[36px]">
                {stat.value}
              </p>
              <p className="mt-1 font-inter text-[16px] text-[#737373]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Help children CTA */}
      <section className="px-6 py-16 text-center sm:px-10">
        <h2 className="font-outfit text-[26px] font-bold text-[#0a0a0a] sm:text-[30px]">
          Help Us Reach More Children
        </h2>
        <p className="mx-auto mt-3 max-w-2xl font-inter text-[16px] leading-relaxed text-[#737373]">
          Your support enables us to expand our reach and create lasting
          change in more communities across Nepal. Every contribution makes a
          difference in a child's life.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/donate"
            className="rounded-[8px] bg-[#171717] px-6 py-2.5 font-inter text-sm font-medium text-[#fafafa] hover:opacity-90"
          >
            Donate Now
          </Link>
          <Link
            to="/volunteer"
            className="rounded-[8px] border border-[#e5e5e5] bg-white px-6 py-2.5 font-inter text-sm font-medium text-[#0a0a0a] hover:bg-black/5"
          >
            Become a Volunteer
          </Link>
        </div>
      </section>
    </div>
  );
}
