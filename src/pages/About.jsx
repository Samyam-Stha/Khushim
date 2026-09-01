import { Link } from "react-router-dom";

const img = {
  hero: "https://www.figma.com/api/mcp/asset/dc22b451-22cb-4dbe-b0c9-398f7b73eb88.png",
  story: "https://www.figma.com/api/mcp/asset/d7c76a34-75eb-4a81-8e8d-d78e6038806a.png",
  migen: "https://www.figma.com/api/mcp/asset/b1d2aa92-2988-46dd-bb66-93c9b9d40a65.png",
  rajesh: "https://www.figma.com/api/mcp/asset/a9f2cd27-97a0-436b-a148-937c77014ca6.png",
  sarah: "https://www.figma.com/api/mcp/asset/0c3beb00-df3b-4598-933b-cef851b5f4e7.png",
};

const stats = [
  { value: "2,847", label: "Children Supported" },
  { value: "24", label: "Villages Reached" },
  { value: "12", label: "Schools Visited" },
  { value: "8", label: "Years of Impact" },
];

const team = [
  {
    name: "Migen Pulami",
    role: "Founder & Director",
    bio: "With several years of experience in humanitarian work, Migen founded Khushimwelfare to create lasting change in Nepal's rural communities.",
    image: img.migen,
  },
  {
    name: "Rajesh Thapa",
    role: "Program Manager",
    bio: "Local community leader with deep understanding of Nepal's educational challenges and sustainable development practices.",
    image: img.rajesh,
  },
  {
    name: "Sarah Mitchell",
    role: "International Coordinator",
    bio: "Coordinates global partnerships and ensures transparent communication between donors and beneficiaries.",
    image: img.sarah,
  },
];

function StatIcon({ index }) {
  const paths = [
    // users
    "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
    // map pin
    "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
    // book
    "M4 19.5A2.5 2.5 0 0 1 6.5 17H20 M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z",
    // calendar
    "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z",
  ];
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-8 w-8"
    >
      <path d={paths[index]} />
    </svg>
  );
}

export default function About() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative flex min-h-[420px] items-center justify-center overflow-hidden py-20 text-center">
        <img
          src={img.hero}
          alt="Community members walking together"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 mx-auto max-w-3xl px-6">
          <h1 className="font-outfit text-[42px] font-bold leading-tight text-white sm:text-[60px]">
            COMMITTED
            <br />
            <span className="text-gray-200">to CHILDREN'S</span>
            <br />
            WELL-BEING
          </h1>
          <p className="mx-auto mt-6 max-w-xl font-inter text-[18px] leading-relaxed text-white/90">
            Khushimwelfare works in collaboration with local communities to
            advance educational, nutritional, and economic well-being
            outcomes for children and families in Nepal.
          </p>
          <a
            href="#our-story"
            className="mt-8 inline-block rounded-lg bg-white px-6 py-2.5 font-inter text-sm font-semibold text-black hover:opacity-90"
          >
            How we do it →
          </a>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-black px-6 py-16 sm:px-10 lg:px-[192px]">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-outfit text-[26px] font-normal text-white sm:text-[30px]">
            Know that your donation is making a difference
          </h2>
          <p className="mx-auto mt-3 max-w-2xl font-inter text-[16px] text-gray-200">
            Khushimwelfare uses 100% of your donation to fund programs that
            help children in Nepal, and we provide complete transparency with
            reports and photos of every project.
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-10 sm:grid-cols-4">
          {stats.map((stat, i) => (
            <div key={stat.label} className="flex flex-col items-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#6a7282]">
                <StatIcon index={i} />
              </div>
              <p className="mt-4 font-outfit text-[28px] font-bold text-white sm:text-[30px]">
                {stat.value}
              </p>
              <p className="mt-1 font-inter text-[14px] text-gray-200">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Story */}
      <section
        id="our-story"
        className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-[126px] lg:py-32"
      >
        <h2 className="font-outfit text-[36px] font-bold text-black sm:text-[48px]">
          Our Story
        </h2>
        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col gap-6 font-inter text-[18px] leading-relaxed text-black/80 sm:text-[20px]">
            <p>
              Khushimwelfare was founded in 2016 when our founder, Priya
              Sharma, witnessed the devastating impact of the Nepal
              earthquake on rural communities. She saw children walking hours
              to damaged schools, families struggling without basic
              resources, and communities that had been forgotten by larger
              aid organizations.
            </p>
            <p>
              What started as a small initiative to rebuild one school has
              grown into a comprehensive program that addresses education,
              nutrition, healthcare, and economic empowerment across 45
              villages in Nepal.
            </p>
          </div>
          <div className="relative overflow-hidden rounded-tr-[30px] rounded-bl-[30px]">
            <img
              src={img.story}
              alt="Children of the community together"
              className="h-[320px] w-full object-cover sm:h-[387px]"
            />
            <div className="absolute right-4 top-4 rounded-[10px] bg-black p-4 shadow-lg">
              <p className="font-spartan text-[22px] font-bold text-white">
                2016
              </p>
              <p className="font-inter text-[13px] text-white">Founded</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-gradient-to-br from-gray-50 to-gray-100 px-6 py-20 sm:px-10 lg:px-[192px] lg:py-24">
        <h2 className="text-center font-outfit text-[36px] font-bold text-black sm:text-[48px]">
          Our Mission & Vision
        </h2>
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-[14px] border-l-4 border-black bg-white p-8 shadow-sm">
            <p className="font-inter text-[20px] font-bold text-black">
              Mission
            </p>
            <p className="mt-4 font-inter text-[18px] font-light leading-relaxed text-black/80">
              To empower children and families in rural Nepal through
              sustainable programs in education, healthcare, and economic
              development, working hand-in-hand with local communities to
              create lasting positive change.
            </p>
          </div>
          <div className="rounded-[14px] border-l-4 border-[#6a7282] bg-white p-8 shadow-sm">
            <p className="font-inter text-[20px] font-bold text-black">
              Vision
            </p>
            <p className="mt-4 font-inter text-[18px] font-light leading-relaxed text-black/80">
              A world where every child in Nepal has access to quality
              education, proper nutrition, healthcare, and the opportunity to
              build a brighter future for themselves and their communities.
            </p>
          </div>
        </div>
      </section>

      {/* Meet Our Team */}
      <section className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-[126px] lg:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-outfit text-[36px] font-bold text-black sm:text-[48px]">
            Meet Our Team
          </h2>
          <p className="mt-4 font-inter text-[18px] text-black/60 sm:text-[20px]">
            Our dedicated team combines international expertise with deep
            local knowledge to ensure every program creates meaningful,
            lasting impact.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member) => (
            <div
              key={member.name}
              className="rounded-[14px] border border-[#e5e5e5] bg-white p-8 text-center shadow-sm"
            >
              <img
                src={member.image}
                alt={member.name}
                className="mx-auto h-32 w-32 rounded-full object-cover"
              />
              <p className="mt-5 font-outfit text-[16px] font-bold text-black">
                {member.name}
              </p>
              <span className="mt-2 inline-block rounded-full bg-[#f5f5f5] px-3 py-1 font-inter text-[12px] font-semibold text-[#171717]">
                {member.role}
              </span>
              <p className="mt-4 font-inter text-[14px] leading-relaxed text-black/60">
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Support CTA */}
      <section className="relative overflow-hidden bg-black px-6 py-16 text-center sm:px-10 lg:px-[192px]">
        <div className="pointer-events-none absolute inset-0 opacity-10">
          <div className="absolute left-10 top-10 h-4 w-4 rounded-full bg-[#99a1af]" />
          <div className="absolute right-20 top-20 h-3 w-3 rounded-full bg-[#d1d5dc]" />
          <div className="absolute bottom-20 left-20 h-2 w-2 rounded-full bg-[#6a7282]" />
          <div className="absolute bottom-10 right-10 h-5 w-5 rounded-full bg-[#99a1af]" />
        </div>
        <div className="relative mx-auto max-w-3xl">
          <h2 className="font-outfit text-[32px] font-bold text-white sm:text-[36px]">
            Want to Support Us?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-inter text-[18px] text-gray-100 sm:text-[20px]">
            Join us in creating lasting change for children in Nepal. Every
            contribution, no matter the size, directly impacts a child's
            future and helps build stronger communities.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/donate"
              className="rounded-lg bg-white px-4 py-2.5 font-inter text-sm font-semibold text-black hover:opacity-90"
            >
              Donate Now
            </Link>
            <Link
              to="/volunteer"
              className="rounded-lg border border-white px-6 py-2.5 font-inter text-sm font-medium text-white hover:bg-white/10"
            >
              Become a Volunteer
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
