<script lang="ts">
  const stats = [
    { value: "2,847", label: "Children Supported", svg: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />' },
    { value: "24", label: "Villages Reached", svg: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />' },
    { value: "12", label: "Schools Visited", svg: '<path fill="#fff" d="M12 14l9-5-9-5-9 5 9 5z" /><path fill="#fff" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />', fill: 'none' },
    { value: "8", label: "Years of Impact", svg: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />' }
  ];

  const team = [
    { image: "/About/about3.jpg", name: "Milijon Pulami", title: "Founder & Director", text: "With several years of experience in humanitarian work, Milijon founded Khushimwelfare to create lasting change in Nepal's rural communities." },
    { image: "/About/about5.jpg", name: "Rajesh Thapa", title: "Program Manager", text: "Local community leader with deep understanding of Nepal's educational challenges and sustainable development practices." },
    { image: "/About/about6.jpg", name: "Sarah Mitchell", title: "International Coordinator", text: "Coordinates global partnerships and ensures transparent communication between donors and beneficiaries." }
  ];
</script>

<div class="font-['Outfit']">
  
  <!-- Hero Section -->
  <section class="relative h-[500px] md:h-[600px] bg-gray-900 text-white flex items-center justify-center overflow-hidden">
    <!-- Placeholder for Hero Image -->
    <div class="absolute inset-0 z-0">
      <div class="absolute inset-0 bg-black/50 z-10"></div>
      <img src="/About/about1.png" alt="Hero background" class="w-full h-full object-cover" />
    </div>
    
    <div class="relative z-20 text-center px-6 max-w-4xl mx-auto flex flex-col items-center">
      <h1 class="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6 ">
        <span class="font-medium tracking-wider text-3xl md:text-5xl block  uppercase">Committed</span>
        <span class="font-light text-gray-300 text-4xl md:text-5xl  ">to CHILDREN'S</span> 
        <span class="font-light  text-4xl md:text-5xl block uppercase ">Well-being</span> 
        
      </h1>
      <p class="text-sm md:text-lg text-gray-200 mb-8 max-w-2xl leading-relaxed">
        Khushimwelfare works in collaboration with local communities to advance educational, nutritional, and economic well-being programs for children and families in Nepal.
      </p>
      <button class="bg-white text-black px-6 py-3 rounded-full font-bold text-sm flex items-center gap-2 hover:bg-gray-100 transition-colors">
        How we do it 
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </button>
    </div>
  </section>

  <!-- Stats Section -->
  <section class="bg-black text-white py-16 md:py-20 px-6">
    <div class="max-w-6xl mx-auto">
      <div class="text-center mb-12">
        <h2 class="text-2xl md:text-3xl font-bold mb-4">Know that your donation is making a difference</h2>
        <p class="text-gray-400 text-sm md:text-base max-w-3xl mx-auto">
          Khushimwelfare uses 100% of your donation to fund programs that help children in Nepal, and we provide complete transparency with reports and photos of every project.
        </p>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
        {#each stats as stat}
        <div class="flex flex-col items-center">
          <div class="w-16 h-16 rounded-full bg-gray-500 flex items-center justify-center mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-gray-300" fill={stat.fill || "none"} viewBox="0 0 24 24" stroke="currentColor">
              {@html stat.svg}
            </svg>
          </div>
          <h3 class="text-3xl md:text-4xl font-bold mb-2">{stat.value}</h3>
          <p class="text-xs text-gray-400 uppercase tracking-wider">{stat.label}</p>
        </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- Our Story Section -->
  <section class="py-20 md:py-32 px-6 max-w-6xl mx-auto">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
      <div>
        <h2 class="text-3xl md:text-4xl font-bold mb-8">Our Story</h2>
        <div class="flex flex-col gap-6 text-gray-600 leading-relaxed text-sm md:text-base">
          <p>
            Khushimwelfare was founded in 2016 when our founder, Priya Sharma, witnessed the devastating impact of the Nepal earthquake on rural communities. She saw children walking hours to damaged schools, families struggling without basic resources, and communities that had been forgotten by larger aid organizations.
          </p>
          <p>
            What started as a small initiative to rebuild one school has grown into a comprehensive program that addresses education, nutrition, healthcare, and economic empowerment across 45 villages in Nepal.
          </p>
        </div>
      </div>
      <div class="rounded-2xl overflow-hidden shadow-xl h-[300px] md:h-[400px]">
        <img src="/About/about2.png" alt="Children saluting" class="w-full h-full object-cover" />
      </div>
    </div>
  </section>

  <!-- Our Mission & Vision Section -->
  <section class="bg-gray-50 py-20 px-6">
    <div class="max-w-6xl mx-auto">
      <h2 class="text-3xl md:text-4xl font-bold text-center mb-16">Our Mission & Vision</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        <!-- Mission Card -->
        <div class="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-4">
          <div class="flex items-center gap-3 mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-gray-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            <h3 class="text-xl font-bold">Mission</h3>
          </div>
          <p class="text-gray-600 text-sm md:text-base leading-relaxed">
            To empower children and families in rural Nepal through sustainable programs in education, healthcare, and economic development, working hand-in-hand with local communities to create lasting positive change.
          </p>
        </div>

        <!-- Vision Card -->
        <div class="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-4">
          <div class="flex items-center gap-3 mb-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-gray-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 class="text-xl font-bold">Vision</h3>
          </div>
          <p class="text-gray-600 text-sm md:text-base leading-relaxed">
            A world where every child in Nepal has access to quality education, proper nutrition, healthcare, and the opportunity to build a brighter future for themselves and their communities.
          </p>
        </div>

      </div>
    </div>
  </section>

  <!-- Meet Our Team Section -->
  <section class="py-20 md:py-32 px-6 max-w-6xl mx-auto text-center">
    <div class="mb-16">
      <h2 class="text-3xl md:text-4xl font-bold mb-4">Meet Our Team</h2>
      <p class="text-gray-500 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
        Our dedicated team combines international expertise with deep local knowledge to ensure every program creates meaningful, lasting impact.
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      {#each team as member}
      <div class="border border-gray-100 rounded-2xl p-8 flex flex-col items-center bg-white shadow-sm hover:shadow-md transition-shadow">
        <div class="w-24 h-24 rounded-full overflow-hidden mb-6 border border-gray-200">
          <img src={member.image} alt={member.name} class="w-full h-full object-cover" />
        </div>
        <h3 class="font-bold text-lg mb-1">{member.name}</h3>
        <p class="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-4">{member.title}</p>
        <p class="text-sm text-gray-500 leading-relaxed">
          {member.text}
        </p>
      </div>
      {/each}
    </div>
  </section>

  <!-- Want to Support Us? Section -->
  <section class="bg-black text-white py-24 px-6 text-center">
    <div class="max-w-3xl mx-auto">
      <h2 class="text-3xl md:text-4xl font-bold mb-6">Want to Support Us?</h2>
      <p class="text-gray-400 text-sm md:text-base leading-relaxed mb-10 max-w-2xl mx-auto">
        Join us in creating lasting change for children in Nepal. Every contribution, no matter the size, directly impacts a child's future and helps build stronger communities.
      </p>
      <div class="flex flex-col sm:flex-row justify-center items-center gap-4">
        <button class="w-full sm:w-auto bg-white text-black px-8 py-3 rounded-lg font-bold text-sm hover:bg-gray-100 transition-colors">
          Donate Now
        </button>
        <button class="w-full sm:w-auto border border-gray-600 text-white px-8 py-3 rounded-lg font-medium text-sm hover:bg-gray-800 transition-colors">
          Become A Volunteer
        </button>
      </div>
    </div>
  </section>

</div>
