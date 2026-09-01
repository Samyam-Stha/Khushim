import { Link, useParams } from "react-router-dom";
import { getPost, posts } from "../data/posts";

export default function BlogDetails() {
  const { id } = useParams();
  const post = getPost(id);
  const related = posts.filter((p) => p.id !== id).slice(0, 2);

  if (!post) {
    return (
      <div className="mx-auto max-w-[1440px] px-6 py-32 text-center sm:px-10 lg:px-[126px]">
        <h1 className="font-outfit text-[36px] font-bold text-black sm:text-[48px]">
          Post not found
        </h1>
        <Link
          to="/blog"
          className="mt-6 inline-block rounded-lg bg-black px-6 py-2.5 font-inter text-sm font-semibold text-white hover:opacity-90"
        >
          Back to Blog
        </Link>
      </div>
    );
  }

  const heroImages = post.heroImages || [post.image, post.image];

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="mx-auto max-w-[864px] px-6 pt-10 sm:px-10">
        <span
          className="inline-block rounded-full px-3 py-1 font-inter text-[12px] font-semibold"
          style={{ backgroundColor: post.tagColor, color: post.tagText }}
        >
          {post.category}
        </span>
        <h1 className="mt-4 font-outfit text-[36px] font-bold leading-tight text-[#0b0b0b] sm:text-[48px]">
          {post.title}
        </h1>
        <div className="mt-3 flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-2">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#636363"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <path d="M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />
            </svg>
            <span className="font-inter text-[14px] text-[#636363]">
              {post.date}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#636363"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21v-1a8 8 0 0 1 16 0v1" />
            </svg>
            <span className="font-inter text-[14px] text-[#636363]">
              {post.author}
            </span>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {heroImages.map((src, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-tr-[10px] rounded-bl-[10px]"
            >
              <img
                src={src}
                alt={`${post.title} ${i + 1}`}
                className="h-[240px] w-full object-cover sm:h-[335px]"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Body */}
      <section className="mx-auto max-w-[864px] px-6 py-10 sm:px-10">
        <div className="flex flex-col gap-6">
          {post.body.map((section, i) => (
            <div key={i}>
              {section.heading && (
                <h2 className="mb-3 font-outfit text-[26px] font-bold text-[#0b0b0b] sm:text-[30px]">
                  {section.heading}
                </h2>
              )}
              <p className="font-inter text-[18px] leading-relaxed text-[#0b0b0b]">
                {section.text}
              </p>
              {section.list && (
                <ul className="mt-3 flex flex-col gap-1.5">
                  {section.list.map((item) => (
                    <li
                      key={item}
                      className="ml-6 list-disc font-inter text-[18px] leading-relaxed text-[#0b0b0b]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-[#dedede] pt-8 sm:flex-row sm:items-center">
          <div>
            <p className="font-inter text-[14px] font-semibold text-[#0b0b0b]">
              Share this story
            </p>
            <div className="mt-2 flex gap-4">
              <button
                type="button"
                className="flex items-center gap-2 rounded-[4px] bg-black px-4 py-2 font-inter text-[14px] font-semibold text-white hover:opacity-90"
              >
                Facebook
              </button>
              <button
                type="button"
                className="flex items-center gap-2 rounded-[4px] bg-black px-4 py-2 font-inter text-[14px] font-semibold text-white hover:opacity-90"
              >
                Twitter
              </button>
            </div>
          </div>
          <Link
            to="/blog"
            className="flex items-center gap-2 rounded-[10px] bg-black px-6 py-3 font-inter text-[16px] font-semibold text-[#f8f8f8] hover:opacity-90"
          >
            Read More Posts
            <span>←</span>
          </Link>
        </div>
      </section>

      {/* Related Stories */}
      {related.length > 0 && (
        <section className="mx-auto max-w-[1152px] px-6 py-10 sm:px-10">
          <h2 className="font-outfit text-[26px] font-bold text-[#0b0b0b] sm:text-[30px]">
            Related Stories
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
            {related.map((p) => (
              <Link
                key={p.id}
                to={`/blog/${p.id}`}
                className="overflow-hidden rounded-[14px] bg-[#f8f8f8]"
              >
                <img
                  src={p.image}
                  alt={p.title}
                  className="h-[192px] w-full object-cover"
                />
                <div className="p-6">
                  <span
                    className="inline-block rounded-full px-2.5 py-0.5 font-inter text-[12px] font-semibold"
                    style={{ backgroundColor: p.tagColor, color: p.tagText }}
                  >
                    {p.category}
                  </span>
                  <p className="mt-3 font-outfit text-[20px] font-bold text-[#0b0b0b]">
                    {p.title}
                  </p>
                  <p className="mt-2 font-outfit text-[14px] leading-relaxed text-[#636363]">
                    {p.excerpt.length > 90
                      ? `${p.excerpt.slice(0, 90)}…`
                      : p.excerpt}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-outfit text-[12px] text-[#636363]">
                      {p.date}
                    </span>
                    <span className="text-[#0b0b0b]">→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
