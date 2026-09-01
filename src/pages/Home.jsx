import { Link } from "react-router-dom";

const img = {
  hero: "https://www.figma.com/api/mcp/asset/631da6c0-43c3-48a7-aec6-c7249725e313.png",
  about: "https://www.figma.com/api/mcp/asset/166eff66-b3d5-4f23-a132-4ae11298cff1.png",
  whatWeDo: "https://www.figma.com/api/mcp/asset/32374af9-2837-4872-804f-cf7a121e34b7.png",
  project1: "https://www.figma.com/api/mcp/asset/274a3833-b489-4cc5-a620-eb098c346a8d.png",
  project2: "https://www.figma.com/api/mcp/asset/d50723a9-d136-4d6f-b20b-d593210f8044.png",
  project3: "https://www.figma.com/api/mcp/asset/4de2999e-9306-494d-af4a-1fe9cdcb4920.png",
  gallery: "https://www.figma.com/api/mcp/asset/d8aae905-cf8a-4b06-87e7-38e0be5f6fa8.png",
};

const projects = [
  { title: "Notre Dame Secondary School, Bandipur", year: "2020", image: img.project1 },
  { title: "Notre Dame Secondary School, Bandipur", year: "2020", image: img.project2 },
  { title: "Notre Dame Secondary School, Bandipur", year: "2020", image: img.project3 },
];

const stats = [
  { value: "3", label: "Destinations" },
  { value: "12", label: "Current Members" },
  { value: "3", label: "Schools helped" },
];

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="mx-auto max-w-[1440px] px-6 pt-8 sm:px-10 lg:px-[126px] lg:pt-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <h1 className="font-outfit text-[40px] font-bold leading-[1.1] text-black sm:text-[48px]">
              Empowering Communities, Transforming Lives
            </h1>
            <p className="mt-6 max-w-[500px] font-inter text-[18px] leading-relaxed text-black/80 sm:text-[20px]">
              khushimwelfare is a non-profit organization dedicated to
              improving the lives of those in need. We work to provide
              essential resources, education, and support to communities
              across Nepal.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/our-work"
                className="rounded-lg bg-black px-6 py-2.5 font-inter text-sm font-semibold text-white hover:opacity-90"
              >
                What We Do
              </Link>
              <a
                href="#our-projects"
                className="rounded-lg border border-black bg-white px-6 py-2.5 font-inter text-sm font-semibold text-[#0a0a0a] hover:bg-black/5"
              >
                Our Projects
              </a>
            </div>
          </div>
          <div className="overflow-hidden rounded-tr-[30px] rounded-bl-[30px]">
            <img
              src={img.hero}
              alt="Children from the community smiling together"
              className="h-[320px] w-full object-cover sm:h-[421px]"
            />
          </div>
        </div>
      </section>

      {/* About */}
      <section className="mx-auto mt-20 max-w-[1440px] px-6 sm:px-10 lg:px-[126px] lg:mt-32">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="overflow-hidden rounded-tl-[30px] rounded-br-[30px] lg:order-1">
            <img
              src={img.about}
              alt="A volunteer supporting a community member"
              className="h-[320px] w-full object-cover sm:h-[553px]"
            />
          </div>
          <div className="lg:order-2">
            <h2 className="font-outfit text-[36px] font-bold text-black sm:text-[48px]">
              About Khushimwelfare
            </h2>
            <p className="mt-6 max-w-[503px] font-inter text-[18px] leading-relaxed text-black/80 sm:text-[20px]">
              khushimwelfare is a non-profit organization dedicated to
              improving the lives of those in need. We work to provide
              essential resources, education, and support to communities
              across Nepal.
            </p>
            <p className="mt-4 max-w-[520px] font-inter text-[16px] leading-relaxed text-black/60 sm:text-[18px]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco.
            </p>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="mx-auto mt-20 max-w-[1440px] px-6 sm:px-10 lg:px-[126px] lg:mt-32">
        <p className="font-outfit text-[36px] font-bold text-black sm:text-[48px]">
          What We Do
        </p>
        <h2 className="mt-2 font-outfit text-[36px] font-bold text-black sm:text-[48px]">
          Flexible to Community Needs
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="max-w-[550px] font-inter text-[18px] leading-relaxed text-black/80 sm:text-[20px]">
              Navigate the ever-evolving challenges of community welfare
              effortlessly. We provide comprehensive solutions across
              education, health, empowerment, and sustainable development
              initiatives.
            </p>
            <div className="mt-10 flex flex-col divide-y divide-black/15">
              <div className="py-5">
                <p className="font-inter text-[22px] font-medium text-black sm:text-[27px]">
                  Education and Skill development
                </p>
                <p className="mt-2 max-w-[560px] font-inter text-[16px] leading-relaxed text-black/70">
                  Empowering children through quality education programs,
                  vocational training, and literacy initiatives that build
                  brighter futures for entire communities.
                </p>
              </div>
              <div className="py-5">
                <p className="font-inter text-[22px] font-medium text-black sm:text-[27px]">
                  Healthcare & Nutrition
                </p>
                <p className="mt-2 max-w-[560px] font-inter text-[16px] leading-relaxed text-black/70">
                  Providing essential healthcare services, nutrition
                  programs, and health awareness campaigns to ensure every
                  community member has access to basic wellness support.
                </p>
              </div>
            </div>
          </div>
          <div className="overflow-hidden rounded-tr-[30px] rounded-bl-[30px]">
            <img
              src={img.whatWeDo}
              alt="Children walking together in their community"
              className="h-[300px] w-full object-cover sm:h-[387px]"
            />
          </div>
        </div>
      </section>

      {/* Our Projects */}
      <section
        id="our-projects"
        className="mx-auto mt-20 max-w-[1440px] px-6 sm:px-10 lg:px-[126px] lg:mt-32"
      >
        <div className="text-center">
          <h2 className="font-outfit text-[36px] font-bold text-black sm:text-[48px]">
            Our Projects
          </h2>
          <p className="mx-auto mt-4 max-w-[745px] font-spartan text-[20px] text-black/70 sm:text-[24px]">
            Khushimwelfare is committed to making a positive impact in the
            communities we serve. Explore our diverse range of projects and
            initiatives.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-[20px] bg-white shadow-[0px_4px_4px_0px_rgba(0,0,0,0.15)]"
            >
              <img
                src={project.image}
                alt={project.title}
                className="h-[256px] w-full rounded-t-[20px] object-cover"
              />
              <div className="p-6">
                <p className="font-spartan text-[22px] text-black">
                  {project.title}
                </p>
                <p className="mt-2 font-inter text-[16px] font-light text-black/60">
                  {project.year}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10 flex justify-center lg:justify-end">
          <Link
            to="/our-work"
            className="rounded-lg bg-black px-6 py-2.5 font-inter text-sm font-semibold text-white hover:opacity-90"
          >
            See More
          </Link>
        </div>
      </section>

      {/* Gallery */}
      <section className="mx-auto mt-20 max-w-[1440px] px-6 sm:px-10 lg:px-[126px] lg:mt-32">
        <h2 className="font-outfit text-[36px] font-bold text-black sm:text-[48px]">
          Capturing the Moments That Matter
        </h2>
        <p className="mt-3 font-inter text-[18px] text-black/70 sm:text-[20px]">
          Explore our work and witness the transformative impact of our work
          through the lens of our dedicated team.
        </p>
        <div className="mt-8 overflow-hidden rounded-tr-[30px] rounded-bl-[30px]">
          <img
            src={img.gallery}
            alt="Children of the community smiling"
            className="h-[300px] w-full object-cover sm:h-[500px] lg:h-[625px]"
          />
        </div>
      </section>

      {/* Statistics */}
      <section className="mx-auto mt-20 max-w-[1440px] px-6 sm:px-10 lg:px-[126px] lg:mt-32">
        <h2 className="text-center font-outfit text-[32px] font-bold text-black sm:text-[48px]">
          Working to make future of our children better!
        </h2>
        <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-inter text-[60px] font-bold text-black sm:text-[80px]">
                {stat.value}
              </p>
              <p className="mt-2 font-inter text-[24px] font-bold text-black sm:text-[35px]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-14 border-t border-black/15" />
      </section>

      {/* Get in Touch */}
      <section className="mx-auto mt-20 max-w-[1440px] px-6 pb-24 sm:px-10 lg:px-[126px] lg:mt-32">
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
    </div>
  );
}
