import { Link, useLocation } from "react-router-dom";

const stats = [
  { value: "100%", label: "Transparent" },
  { value: "24/7", label: "Support" },
  { value: "1000+", label: "Lives Impacted" },
];

export default function PaymentSuccess() {
  const location = useLocation();
  const { amount, name } = location.state || {};

  return (
    <div className="bg-white">
      <section className="mx-auto max-w-[640px] px-6 py-16 sm:px-10">
        <div className="flex justify-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#dcfce7]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#16a34a"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-12 w-12"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </div>
        </div>

        <div className="mt-8 rounded-[14px] border border-[#e5e5e5] bg-white p-8 text-center shadow-sm sm:p-10">
          <h1 className="font-outfit text-[30px] font-bold text-[#0a0a0a] sm:text-[36px]">
            Thank You for Your Donation
          </h1>
          <p className="mx-auto mt-4 max-w-md font-inter text-[18px] leading-relaxed text-[#737373]">
            Your generous contribution will help us make a real difference in
            the lives of those we serve. We are deeply grateful for your
            support.
          </p>

          {amount ? (
            <p className="mt-4 font-outfit text-[20px] font-semibold text-[#0a0a0a]">
              {name ? `${name}, y` : "Y"}our donation of Rs.{" "}
              {Number(amount).toLocaleString()} was received.
            </p>
          ) : null}

          <div className="mt-6 rounded-[10px] bg-[#f5f5f5]/50 p-6">
            <p className="font-inter text-[14px] leading-relaxed text-[#737373]">
              A confirmation email has been sent to your registered email
              address with the donation receipt and details.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/"
              className="rounded-[8px] bg-[#171717] px-6 py-2.5 font-inter text-sm font-medium text-[#fafafa] hover:opacity-90"
            >
              Return to Home
            </Link>
            <Link
              to="/our-work"
              className="rounded-[8px] border border-[#e5e5e5] bg-white px-6 py-2.5 font-inter text-sm font-medium text-[#0a0a0a] hover:bg-black/5"
            >
              See Our Work
            </Link>
          </div>
        </div>

        <div className="mt-10 text-center">
          <p className="font-outfit text-[16px] font-semibold text-[#0a0a0a]">
            What Happens Next?
          </p>
          <p className="mx-auto mt-2 max-w-md font-inter text-[14px] leading-relaxed text-[#737373]">
            Your donation will be processed and allocated to our ongoing
            welfare programs. You can track the impact of your contribution
            through our regular updates and reports.
          </p>
          <div className="mx-auto mt-6 flex max-w-md items-center justify-center gap-8 border-t border-[#e5e5e5] pt-6">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-outfit text-[24px] font-bold text-[#0a0a0a]">
                  {s.value}
                </p>
                <p className="font-inter text-[12px] text-[#737373]">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
