import { useState } from "react";
import { useNavigate } from "react-router-dom";

const presetAmounts = [500, 1000, 2500, 5000];

const trust = [
  {
    label: "Secure Payment",
    icon: "M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6l-8-4Z",
  },
  {
    label: "100% Transparent",
    icon: "M12 22c5.5-1 9-5 9-11V5l-9-3-9 3v6c0 6 3.5 10 9 11Z M8 12l2.5 2.5L16 9",
  },
  {
    label: "Tax Deductible",
    icon: "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 1 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z",
  },
];

export default function Donate() {
  const navigate = useNavigate();
  const [amount, setAmount] = useState(1000);
  const [customAmount, setCustomAmount] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [message, setMessage] = useState("");

  const update = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const finalAmount = customAmount ? Number(customAmount) : amount;

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/donate/success", {
      state: {
        amount: finalAmount,
        name: form.name,
        email: form.email,
      },
    });
  };

  return (
    <div className="bg-white">
      <section className="mx-auto max-w-[672px] px-6 py-16 pb-24 sm:px-10">
        <div className="text-center">
          <h1 className="font-outfit text-[36px] font-bold text-[#0a0a0a] sm:text-[48px]">
            Make a Difference Today
          </h1>
          <p className="mx-auto mt-4 max-w-xl font-inter text-[18px] leading-relaxed text-[#737373]">
            Your generous donation helps us continue our mission to support
            those in need. Every contribution makes a real impact.
          </p>
        </div>

        <div className="mt-10 rounded-[14px] border border-[#e5e5e5] bg-white p-6 shadow-sm sm:p-8">
          <p className="font-outfit text-[24px] font-semibold text-[#0a0a0a]">
            Donation Details
          </p>
          <p className="mt-1 font-inter text-[14px] text-[#737373]">
            Fill in your information below to complete your donation
          </p>

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              <div>
                <label className="mb-2 block font-inter text-[14px] font-medium text-[#0a0a0a]">
                  Full Name *
                </label>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={update("name")}
                  placeholder="Enter your full name"
                  className="w-full rounded-[8px] border border-[#e5e5e5] px-3.5 py-2.5 font-inter text-[14px] text-[#0a0a0a] outline-none focus:border-black"
                />
              </div>
              <div>
                <label className="mb-2 block font-inter text-[14px] font-medium text-[#0a0a0a]">
                  Email Address *
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={update("email")}
                  placeholder="your.email@example.com"
                  className="w-full rounded-[8px] border border-[#e5e5e5] px-3.5 py-2.5 font-inter text-[14px] text-[#0a0a0a] outline-none focus:border-black"
                />
              </div>
              <div>
                <label className="mb-2 block font-inter text-[14px] font-medium text-[#0a0a0a]">
                  Phone Number *
                </label>
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={update("phone")}
                  placeholder="+977 XXXXX XXXXX"
                  className="w-full rounded-[8px] border border-[#e5e5e5] px-3.5 py-2.5 font-inter text-[14px] text-[#0a0a0a] outline-none focus:border-black"
                />
              </div>
            </div>

            <div className="flex flex-col gap-4 border-t border-[#e5e5e5] pt-6">
              <div>
                <label className="mb-2 block font-inter text-[14px] font-medium text-[#0a0a0a]">
                  Donation Amount (Rs) *
                </label>
                <div className="grid grid-cols-4 gap-3">
                  {presetAmounts.map((a) => (
                    <button
                      key={a}
                      type="button"
                      onClick={() => {
                        setAmount(a);
                        setCustomAmount("");
                      }}
                      className={`rounded-[8px] border px-3 py-2 font-inter text-[14px] font-medium transition-colors ${
                        !customAmount && amount === a
                          ? "border-black bg-black text-white"
                          : "border-[#e5e5e5] bg-white text-[#0a0a0a] hover:bg-black/5"
                      }`}
                    >
                      {a}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="mb-2 block font-inter text-[14px] font-medium text-[#0a0a0a]">
                  Or enter custom amount
                </label>
                <input
                  type="number"
                  min="1"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  placeholder="Enter amount in Rupees"
                  className="w-full rounded-[8px] border border-[#e5e5e5] px-3.5 py-2.5 font-inter text-[14px] text-[#0a0a0a] outline-none focus:border-black"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block font-inter text-[14px] font-medium text-[#0a0a0a]">
                Message (Optional)
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Leave a message of support..."
                className="w-full rounded-[8px] border border-[#e5e5e5] px-3.5 py-2.5 font-inter text-[14px] text-[#0a0a0a] outline-none focus:border-black"
              />
            </div>

            <button
              type="submit"
              className="rounded-[8px] bg-[#171717] py-3 font-inter text-[16px] font-medium text-[#fafafa] hover:opacity-90"
            >
              Complete Donation
            </button>
            <p className="text-center font-inter text-[12px] leading-relaxed text-[#737373]">
              By donating, you agree to our terms and conditions. Your
              donation is secure and will be used to support our welfare
              programs.
            </p>
          </form>
        </div>

        <div className="mt-8 flex flex-col items-center gap-4">
          <p className="font-inter text-[14px] text-[#737373]">
            Khushimwelfare is a registered non-profit organization
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            {trust.map((t) => (
              <div key={t.label} className="flex items-center gap-2">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#737373"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <path d={t.icon} />
                </svg>
                <span className="font-inter text-[12px] text-[#737373]">
                  {t.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
