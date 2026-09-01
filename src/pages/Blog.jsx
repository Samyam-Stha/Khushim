import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { posts } from "../data/posts";

export default function Blog() {
  const [search, setSearch] = useState("");

  const featured = posts.find((p) => p.featured);
  const rest = posts.filter((p) => !p.featured);

  const filtered = useMemo(() => {
    return rest.filter(
      (p) =>
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, rest]);

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="mx-auto max-w-[900px] px-6 pt-16 text-center sm:px-10">
        <h1 className="font-outfit text-[36px] font-bold text-[#0a0a0a] sm:text-[48px]">
          Our Blog
        </h1>
        <p className="mx-auto mt-4 max-w-[652px] font-inter text-[16px] leading-relaxed text-black sm:text-[18px]">
          Insights, stories, and updates from Khushimwelfare. Learn about our
          impact, meet our community, and stay informed about our mission to
          support children in need.
        </p>
        <div className="relative mx-auto mt-8 max-w-[448px]">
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
            placeholder="Search blogs or articles..."
            className="w-full rounded-[10px] border border-[#e5e5e5] py-2.5 pl-10 pr-4 font-inter text-[16px] text-[#0a0a0a] outline-none focus:border-black"
          />
        </div>
      </section>

      {/* Featured */}
      {featured && (
        <section className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 lg:px-[126px]">
          <h2 className="font-outfit text-[26px] font-bold text-[#0a0a0a] sm:text-[30px]">
            Featured
          </h2>
          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
            <div>
              <span
                className="inline-block rounded-full px-2.5 py-0.5 font-inter text-[12px] font-semibold"
                style={{ backgroundColor: featured.tagColor, color: featured.tagText }}
              >
                {featured.category}
              </span>
              <h3 className="mt-4 font-outfit text-[32px] font-bold text-[#0a0a0a] sm:text-[40px]">
                {featured.title}
              </h3>
              <p className="mt-4 font-inter text-[18px] leading-relaxed text-[#737373]">
                {featured.excerpt}
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <Link
                  to={`/blog/${featured.id}`}
                  className="rounded-[8px] bg-[#171717] px-6 py-2.5 font-inter text-sm font-medium text-[#fafafa] hover:opacity-90"
                >
                  Read More
                </Link>
                <button
                  type="button"
                  className="rounded-[8px] border border-[#e5e5e5] bg-white px-6 py-2.5 font-inter text-sm font-medium text-[#0a0a0a] hover:bg-black/5"
                >
                  Share
                </button>
              </div>
            </div>
            <div className="overflow-hidden rounded-tr-[10px] rounded-bl-[10px]">
              <img
                src={featured.image}
                alt={featured.title}
                className="h-[300px] w-full object-cover sm:h-[458px]"
              />
            </div>
          </div>
        </section>
      )}

      {/* Latest Stories */}
      <section className="mx-auto max-w-[1440px] px-6 pb-16 sm:px-10 lg:px-[126px]">
        <h2 className="font-outfit text-[26px] font-bold text-[#0b0b0b] sm:text-[30px]">
          Latest Stories
        </h2>
        {filtered.length === 0 ? (
          <p className="mt-8 font-inter text-black/60">
            No articles match your search.
          </p>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.id}`}
                className="overflow-hidden rounded-[14px] bg-[#f8f8f8]"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-[192px] w-full object-cover"
                />
                <div className="p-6">
                  <span
                    className="inline-block rounded-full px-2.5 py-0.5 font-inter text-[12px] font-semibold"
                    style={{ backgroundColor: post.tagColor, color: post.tagText }}
                  >
                    {post.category}
                  </span>
                  <p className="mt-3 font-outfit text-[20px] font-bold text-[#0b0b0b]">
                    {post.title}
                  </p>
                  <p className="mt-2 font-outfit text-[14px] leading-relaxed text-[#636363]">
                    {post.excerpt.length > 90
                      ? `${post.excerpt.slice(0, 90)}…`
                      : post.excerpt}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-outfit text-[12px] text-[#636363]">
                      {post.date}
                    </span>
                    <span className="text-[#0b0b0b]">→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Support CTA */}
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
