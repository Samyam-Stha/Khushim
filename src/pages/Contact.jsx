import { Link } from "react-router-dom";

const img = {
  hero: "https://www.figma.com/api/mcp/asset/171f2fc9-6ee3-4a9e-a7e3-e0be3a41977d.png",
  map: "https://www.figma.com/api/mcp/asset/9e9dfecb-c689-43fe-8ee6-c767519d3089.png",
};

const social = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    path: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm5 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm5.2-3.2a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z",
  },
  {
    label: "Twitter",
    href: "https://twitter.com",
    path: "M23 4.9c-.8.4-1.7.7-2.6.8a4.5 4.5 0 0 0 2-2.5c-.9.5-1.9.9-2.9 1.1a4.5 4.5 0 0 0-7.7 4.1A12.8 12.8 0 0 1 2.6 3.6a4.5 4.5 0 0 0 1.4 6 4.5 4.5 0 0 1-2-.6v.1a4.5 4.5 0 0 0 3.6 4.4 4.5 4.5 0 0 1-2 .1 4.5 4.5 0 0 0 4.2 3.1A9 9 0 0 1 1 18.6a12.7 12.7 0 0 0 6.9 2c8.3 0 12.8-6.9 12.8-12.8v-.6c.9-.6 1.6-1.4 2.3-2.3Z",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    path: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.6c0-1.34-.02-3.07-1.87-3.07-1.87 0-2.16 1.46-2.16 2.97V21h-4V9Z",
  },
  {
    label: "YouTube",
    href: "https://youtube.com",
    path: "M23 12s0-3.4-.44-5a3 3 0 0 0-2.1-2.1C18.8 4.4 12 4.4 12 4.4s-6.8 0-8.46.5A3 3 0 0 0 1.44 7C1 8.6 1 12 1 12s0 3.4.44 5a3 3 0 0 0 2.1 2.1c1.66.5 8.46.5 8.46.5s6.8 0 8.46-.5a3 3 0 0 0 2.1-2.1c.44-1.6.44-5 .44-5ZM9.75 15.5v-7l6 3.5-6 3.5Z",
  },
];

function ContactIcon({ path }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6 flex-shrink-0"
    >
      <path d={path} />
    </svg>
  );
}

export default function Contact() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="mx-auto max-w-[1440px] px-6 pt-8 sm:px-10 lg:px-[126px] lg:pt-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <h1 className="font-outfit text-[36px] font-bold text-black sm:text-[48px]">
              Your Help Matters
            </h1>
            <p className="mt-6 max-w-[500px] font-inter text-[18px] leading-relaxed text-black/80 sm:text-[20px]">
              Your donation will provide essential resources like school
              supplies, nutritious meals, and healthcare, giving these
              children the opportunity to thrive. Together, we can create a
              brighter future for those who need it most.
            </p>
            <Link
              to="/donate"
              className="mt-8 inline-block rounded-lg bg-black px-6 py-2.5 font-inter text-sm font-semibold text-white hover:opacity-90"
            >
              Donate Now
            </Link>
          </div>
          <div className="overflow-hidden rounded-tr-[30px] rounded-bl-[30px]">
            <img
              src={img.hero}
              alt="Illustration of children being cared for"
              className="h-[320px] w-full object-cover sm:h-[521px]"
            />
          </div>
        </div>
      </section>

      {/* Get in Touch */}
      <section className="mx-auto mt-20 max-w-[1440px] px-6 pb-20 sm:px-10 lg:px-[126px] lg:mt-32">
        <div className="mx-auto max-w-[595px] text-center">
          <h2 className="font-outfit text-[36px] font-bold text-black sm:text-[48px]">
            Get in Touch
          </h2>
          <p className="mt-4 font-inter text-[18px] font-light text-black/70 sm:text-[20px]">
            Have a question, feedback, or want to get involved? We'd love to
            hear from you.
          </p>
          <form
            className="mt-8 flex flex-col gap-5 text-left"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1 block font-inter text-[18px] font-extralight text-black/80">
                  Name
                </label>
                <input
                  type="text"
                  className="w-full rounded-[8px] border border-black/20 px-4 py-2.5 outline-none focus:border-black"
                />
              </div>
              <div>
                <label className="mb-1 block font-inter text-[18px] font-extralight text-black/80">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full rounded-[8px] border border-black/20 px-4 py-2.5 outline-none focus:border-black"
                />
              </div>
            </div>
            <div>
              <label className="mb-1 block font-inter text-[18px] font-extralight text-black/80">
                Message
              </label>
              <textarea
                rows={5}
                className="w-full rounded-[8px] border border-black/20 px-4 py-2.5 outline-none focus:border-black"
              />
            </div>
            <div className="flex justify-center">
              <button
                type="submit"
                className="rounded-lg bg-black px-6 py-2.5 font-inter text-sm font-semibold text-white hover:opacity-90"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Contact info + map */}
      <section className="mx-auto max-w-[1440px] px-6 pb-24 sm:px-10 lg:px-[126px]">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="overflow-hidden rounded-[10px] border border-black/40 shadow-[0px_4px_4px_0px_rgba(0,0,0,0.15)]">
            <img
              src={img.map}
              alt="Map showing our location in Kupondole, Lalitpur"
              className="h-[320px] w-full object-cover sm:h-[420px]"
            />
          </div>
          <div>
            <h3 className="font-outfit text-[32px] font-bold text-black sm:text-[40px]">
              Contact Us
            </h3>
            <div className="mt-6 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <ContactIcon path="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
                <p className="font-inter text-[20px] text-black sm:text-[24px]">
                  Kupondole, Lalitpur
                </p>
              </div>
              <div className="flex items-center gap-3">
                <ContactIcon path="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.4 2.1L8.1 9.6a16 16 0 0 0 6 6l1.1-1.2a2 2 0 0 1 2.1-.4c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.7 2Z" />
                <p className="font-inter text-[20px] text-black sm:text-[24px]">
                  01-4421312
                </p>
              </div>
              <div className="flex items-center gap-3">
                <ContactIcon path="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z M22 6 12 13 2 6" />
                <p className="font-inter text-[20px] text-black sm:text-[24px]">
                  info@khushimwelfare.com
                </p>
              </div>
            </div>

            <h3 className="mt-10 font-outfit text-[32px] font-bold text-black sm:text-[40px]">
              Follow Us
            </h3>
            <div className="mt-5 flex gap-4">
              {social.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white transition-opacity hover:opacity-80"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-5 w-5"
                  >
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
