import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="rounded-tr-[40px] bg-black px-6 pb-10 pt-14 text-white sm:px-10 lg:px-[126px]">
      <div className="mx-auto flex max-w-[1188px] flex-col gap-12 lg:flex-row lg:justify-between">
        <div className="flex flex-col gap-4">
          <p className="font-spartan text-[36px] font-bold tracking-tight sm:text-[44px]">
            khushimwelfare
          </p>
          <p className="max-w-[260px] font-roboto text-[15px] leading-[23px] text-white/80">
            No need to worry, we'll help you make sense of it all..
          </p>
          <form
            className="mt-2 flex items-center gap-2"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Your email"
              className="w-full max-w-[220px] rounded-[5px] bg-[#fefdfb] px-4 py-3 font-roboto text-[15px] text-[#8b8b8b] outline-none"
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className="flex h-[38px] w-[38px] flex-shrink-0 items-center justify-center rounded-[5px] bg-white/10 hover:bg-white/20"
            >
              →
            </button>
          </form>
        </div>

        <div className="grid grid-cols-2 gap-x-10 gap-y-8 sm:grid-cols-2">
          <div className="flex flex-col gap-4">
            <p className="font-inter text-[22px] font-light">Support</p>
            <ul className="flex flex-col gap-3 font-inter text-[17px] font-semibold text-white/90">
              <li>
                <Link to="/contact">Contact us</Link>
              </li>
              <li>
                <Link to="/faqs">FAQs</Link>
              </li>
              <li>
                <a href="mailto:info@khushimwelfare.com">
                  info@khushimwelfare.com
                </a>
              </li>
              <li>01-0122312</li>
            </ul>
          </div>
          <div className="flex flex-col gap-4">
            <p className="font-inter text-[22px] font-light">About</p>
            <ul className="flex flex-col gap-3 font-inter text-[17px] font-semibold text-white/90">
              <li>
                <Link to="/about">About Khushimwelfare</Link>
              </li>
              <li>
                <Link to="/about#mission">Our mission</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-[1188px] border-t border-white/20 pt-6 text-center font-inter text-sm text-white/50">
        © {new Date().getFullYear()} Khushimwelfare. All rights reserved.
      </div>
    </footer>
  );
}
