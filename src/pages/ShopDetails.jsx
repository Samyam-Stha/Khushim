import { Link, useParams } from "react-router-dom";
import { getProduct, products } from "../data/products";

function StatusColor(status) {
  if (status === "In Stock") return "text-[#00a63e]";
  if (status === "Limited Stock") return "text-[#e17100]";
  return "text-[#737373]";
}

export default function ShopDetails() {
  const { id } = useParams();
  const product = getProduct(id);
  const related = products.filter((p) => p.id !== id).slice(0, 3);

  if (!product) {
    return (
      <div className="mx-auto max-w-[1440px] px-6 py-32 text-center sm:px-10 lg:px-[126px]">
        <h1 className="font-outfit text-[36px] font-bold text-black sm:text-[48px]">
          Artwork not found
        </h1>
        <Link
          to="/shop"
          className="mt-6 inline-block rounded-lg bg-black px-6 py-2.5 font-inter text-sm font-semibold text-white hover:opacity-90"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-[1440px] px-6 pt-8 sm:px-10 lg:px-[126px]">
        <div className="flex items-center gap-2 font-inter text-[14px] text-[#737373]">
          <Link to="/shop" className="flex items-center gap-1.5 hover:text-black">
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
            Back to Shop
          </Link>
          <span>/</span>
          <span className="text-[#0a0a0a]">{product.title}</span>
        </div>
      </div>

      {/* Product details */}
      <section className="mx-auto max-w-[1440px] px-6 py-10 sm:px-10 lg:px-[126px]">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative overflow-hidden rounded-tl-[10px] rounded-tr-[10px]">
            <img
              src={product.image}
              alt={product.title}
              className="h-[400px] w-full object-cover sm:h-[526px]"
            />
            <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 font-inter text-[12px] font-semibold text-[#0a0a0a]">
              {product.category}
            </span>
          </div>

          <div>
            <h1 className="font-outfit text-[26px] font-bold text-[#0a0a0a] sm:text-[30px]">
              {product.title}
            </h1>
            <p className="mt-1 font-outfit text-[18px] text-[#737373]">
              by {product.artist}
            </p>
            <p className="mt-6 font-outfit text-[26px] font-bold text-[#0a0a0a] sm:text-[30px]">
              Rs. {product.price.toLocaleString()}
            </p>
            <p className="mt-8 max-w-[538px] font-inter text-[16px] leading-relaxed text-[#737373]">
              {product.description}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[#e5e5e5] pt-6 sm:max-w-[500px]">
              <div>
                <p className="font-inter text-[14px] font-medium text-[#0a0a0a]">
                  Dimensions:
                </p>
                <p className="font-inter text-[14px] text-[#737373]">
                  {product.dimensions}
                </p>
              </div>
              <div>
                <p className="font-inter text-[14px] font-medium text-[#0a0a0a]">
                  Status:
                </p>
                <p className={`font-inter text-[14px] font-medium ${StatusColor(product.status)}`}>
                  {product.status}
                </p>
              </div>
              <div>
                <p className="font-inter text-[14px] font-medium text-[#0a0a0a]">
                  Year:
                </p>
                <p className="font-inter text-[14px] text-[#737373]">
                  {product.year}
                </p>
              </div>
            </div>

            <div className="mt-8 flex gap-4 border-t border-[#e5e5e5] pt-6">
              <button
                type="button"
                className="flex items-center gap-2 rounded-[8px] bg-[#171717] px-6 py-2.5 font-inter text-sm font-medium text-[#fafafa] hover:opacity-90"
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
                Add to Cart
              </button>
              <button
                type="button"
                className="rounded-[8px] border border-black bg-white/90 px-6 py-2.5 font-inter text-sm font-medium text-black hover:bg-black/5"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* You May Also Like */}
      <section className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 lg:px-[126px]">
        <h2 className="text-center font-outfit text-[36px] font-bold text-black sm:text-[48px]">
          You May Also Like
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => (
            <div
              key={p.id}
              className="overflow-hidden rounded-[10px] border border-black/10 shadow-[0px_4px_4px_0px_rgba(0,0,0,0.1)]"
            >
              <div className="relative">
                <img
                  src={p.image}
                  alt={p.title}
                  className="h-[256px] w-full object-cover"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 font-inter text-[12px] font-semibold text-[#0a0a0a]">
                  {p.category}
                </span>
              </div>
              <div className="flex items-center justify-between p-4">
                <div>
                  <Link
                    to={`/shop/${p.id}`}
                    className="font-outfit text-[16px] font-semibold text-[#0a0a0a] hover:underline"
                  >
                    {p.title}
                  </Link>
                  <p className="font-inter text-[14px] text-[#737373]">
                    by {p.artist}
                  </p>
                  <p className="mt-1 font-outfit text-[18px] font-bold text-[#0a0a0a]">
                    Rs. {p.price.toLocaleString()}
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
      </section>
    </div>
  );
}
