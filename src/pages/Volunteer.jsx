import { useState } from "react";

const benefits = [
  {
    title: "Make an Impact",
    description: "Directly contribute to positive change in your community",
    icon: "M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6l-8-4Z",
  },
  {
    title: "Learn and Grow",
    description: "Expand your skills and knowledge while making a difference",
    icon: "M12 3 2 8l10 5 10-5-10-5ZM2 8v8M22 8v8M6 10v6c0 1.5 2.5 3 6 3s6-1.5 6-3v-6",
  },
  {
    title: "Connect with Others",
    description: "Build relationships and collaborate with like-minded individuals",
    icon: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
  },
];

const initialForm = {
  name: "",
  email: "",
  phone: "",
  address: "",
  skills: "",
  availability: "",
  motivation: "",
};

export default function Volunteer() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const update = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-white">
      <section className="mx-auto max-w-[672px] px-6 py-16 sm:px-10">
        <div className="text-center">
          <h1 className="font-outfit text-[36px] font-bold text-[#0a0a0a] sm:text-[48px]">
            Be a Volunteer
          </h1>
          <p className="mx-auto mt-4 max-w-xl font-inter text-[18px] leading-relaxed text-[#737373]">
            Join our team of dedicated volunteers and help us make a positive
            impact in the community. Your time and skills can change lives.
          </p>
        </div>

        <div className="mt-10 rounded-[14px] border border-[#e5e5e5] bg-white p-6 shadow-sm sm:p-8">
          <p className="font-outfit text-[24px] font-semibold text-[#0a0a0a]">
            Volunteer Application
          </p>
          <p className="mt-1 font-inter text-[14px] text-[#737373]">
            Fill in your information below to apply as a volunteer
          </p>

          {submitted ? (
            <div className="mt-8 rounded-[10px] bg-[#f5f5f5] p-6 text-center">
              <p className="font-outfit text-[18px] font-semibold text-[#0a0a0a]">
                Thank you, {form.name || "friend"}!
              </p>
              <p className="mt-2 font-inter text-[14px] text-[#737373]">
                We've received your application and will contact you within
                3-5 business days.
              </p>
            </div>
          ) : (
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
                <div>
                  <label className="mb-2 block font-inter text-[14px] font-medium text-[#0a0a0a]">
                    Address *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.address}
                    onChange={update("address")}
                    placeholder="Enter your address"
                    className="w-full rounded-[8px] border border-[#e5e5e5] px-3.5 py-2.5 font-inter text-[14px] text-[#0a0a0a] outline-none focus:border-black"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-4 border-t border-[#e5e5e5] pt-6">
                <div>
                  <label className="mb-2 block font-inter text-[14px] font-medium text-[#0a0a0a]">
                    Skills & Experience
                  </label>
                  <textarea
                    rows={3}
                    value={form.skills}
                    onChange={update("skills")}
                    placeholder="Tell us about your skills and relevant experience..."
                    className="w-full rounded-[8px] border border-[#e5e5e5] px-3.5 py-2.5 font-inter text-[14px] text-[#0a0a0a] outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="mb-2 block font-inter text-[14px] font-medium text-[#0a0a0a]">
                    Availability *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.availability}
                    onChange={update("availability")}
                    placeholder="e.g., Weekends, Weekdays after 5 PM"
                    className="w-full rounded-[8px] border border-[#e5e5e5] px-3.5 py-2.5 font-inter text-[14px] text-[#0a0a0a] outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="mb-2 block font-inter text-[14px] font-medium text-[#0a0a0a]">
                    Why do you want to volunteer? (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={form.motivation}
                    onChange={update("motivation")}
                    placeholder="Share your motivation..."
                    className="w-full rounded-[8px] border border-[#e5e5e5] px-3.5 py-2.5 font-inter text-[14px] text-[#0a0a0a] outline-none focus:border-black"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="rounded-[8px] bg-[#171717] py-3 font-inter text-[16px] font-medium text-[#fafafa] hover:opacity-90"
              >
                Apply for Volunteer
              </button>
              <p className="text-center font-inter text-[12px] leading-relaxed text-[#737373]">
                By applying, you agree to our volunteer terms and conditions.
                We will contact you within 3-5 business days.
              </p>
            </form>
          )}
        </div>

        <div className="mt-14">
          <h2 className="text-center font-outfit text-[20px] font-semibold text-[#0a0a0a]">
            Why Volunteer With Us?
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {benefits.map((b) => (
              <div
                key={b.title}
                className="rounded-[10px] bg-[#f5f5f5]/50 p-6 text-center"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-black/10">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#171717"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-6 w-6"
                  >
                    <path d={b.icon} />
                  </svg>
                </div>
                <p className="mt-4 font-outfit text-[16px] font-semibold text-[#0a0a0a]">
                  {b.title}
                </p>
                <p className="mt-2 font-inter text-[14px] leading-relaxed text-[#737373]">
                  {b.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
