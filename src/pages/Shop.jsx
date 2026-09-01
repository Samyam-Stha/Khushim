import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { products } from "../data/products";

const categories = ["All", "Sculpture", "Artwork", "Painting"];

export default function Shop() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showFilter, setShowFilter] = useState(false);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch =
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.artist.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === "All" || p.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="mx-auto max-w-[900px] px-6 pt-16 text-center sm:px-10">
        <h1 className="font-outfit text-[36px] font-bold text-[#0a0a0a] sm:text-[48px]">
          Art For a Cause
        </h1>
        <p className="mx-auto mt-4 max-w-[652px] font-inter text-[16px] leading-relaxed text-black sm:text-[18px]">
          Explore our curated collection of paintings, sculptures, and
          artworks from talented artists around the world. Each piece tells a
          story and supports our cause in a way.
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
              placeholder="Search artworks..."
              className="w-full rounded-[10px] border border-[#e5e5e5] py-2.5 pl-10 pr-4 font-inter text-[16px] text-[#0a0a0a] outline-none focus:border-black"
            />
          </div>
          <button
            type="button"
            onClick={() => setShowFilter((v) => !v)}
            className="flex items-center gap-1.5 rounded-[8px] bg-[#171717] px-4 py-2.5 font-inter text-[14px] font-medium text-[#fafafa] hover:opacity-90"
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
              <path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3Z" />
            </svg>
            Filter
          </button>
          {showFilter && (
            <div className="absolute right-0 top-full z-10 mt-2 w-44 rounded-[10px] border border-[#e5e5e5] bg-white p-2 shadow-lg">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    setCategory(c);
                    setShowFilter(false);
                  }}
                  className={`block w-full rounded-[6px] px-3 py-2 text-left font-inter text-[14px] ${
                    category === c
                      ? "bg-[#171717] text-white"
                      : "text-black hover:bg-black/5"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Products */}
      <section className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 lg:px-[126px]">
        {filtered.length === 0 ? (
          <p className="py-16 text-center font-inter text-black/60">
            No artworks match your search.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => (
              <div
                key={product.id}
                className="overflow-hidden rounded-[10px] border border-black/10 shadow-[0px_4px_4px_0px_rgba(0,0,0,0.1)]"
              >
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="h-[256px] w-full object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 font-inter text-[12px] font-semibold text-[#0a0a0a]">
                    {product.category}
                  </span>
                </div>
                <div className="flex items-center justify-between p-4">
                  <div>
                    <Link
                      to={`/shop/${product.id}`}
                      className="font-outfit text-[16px] font-semibold text-[#0a0a0a] hover:underline"
                    >
                      {product.title}
                    </Link>
                    <p className="font-inter text-[14px] text-[#737373]">
                      by {product.artist}
                    </p>
                    <p className="mt-1 font-outfit text-[18px] font-bold text-[#0a0a0a]">
                      Rs. {product.price.toLocaleString()}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="flex items-center gap-1.5 rounded-[8px] bg-[#171717] px-3 py-2 font-inter text-[14px] font-medium text-[#fafafa] hover:opacity-90"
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
                      <circle cx="8" cy="21" r="1" />
                      <circle cx="19" cy="21" r="1" />
                      <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 2-1.75l1.1-8.25H5.12" />
                    </svg>
                    Add
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="bg-white px-6 py-20 text-center sm:px-10">
        <h2 className="font-outfit text-[26px] font-bold text-[#0a0a0a] sm:text-[30px]">
          Can't Find What You're Looking For?
        </h2>
        <p className="mx-auto mt-3 max-w-[604px] font-inter text-[16px] leading-relaxed text-[#737373]">
          We work with artists worldwide to bring you unique pieces. Contact
          us for custom commissions or to inquire about specific artworks.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/contact"
            className="rounded-[8px] bg-[#171717] px-6 py-2.5 font-inter text-sm font-medium text-[#fafafa] hover:opacity-90"
          >
            Request Custom Art
          </Link>
          <Link
            to="/contact"
            className="rounded-[8px] border border-[#e5e5e5] bg-white px-6 py-2.5 font-inter text-sm font-medium text-[#0a0a0a] hover:bg-black/5"
          >
            Contact Our Team
          </Link>
        </div>
      </section>
    </div>
  );
}
