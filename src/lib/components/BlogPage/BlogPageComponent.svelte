<script lang="ts">

</script>

<div  class="p-8 md:px-20 md:py-14 flex flex-col gap-8 md:gap-12">
  
  <!-- Page Header -->
  <div class="text-center max-w-3xl mx-auto mb-16">
    <h1 class="text-4xl md:text-5xl font-extrabold mb-6">Our Blog</h1>
    <p class="text-gray-600 text-sm md:text-base leading-relaxed mb-10">
      Insights, stories, and updates from KhushimWelfare. Learn about our impact, 
      meet our community, and stay informed about our mission to support 
      children in need.
    </p>

    <!-- Search and Filter -->
    <div class="flex flex-col sm:flex-row justify-center items-center gap-4">
      <div class="relative w-full sm:w-[400px]">
        <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </span>
        <input 
          type="text" 
          placeholder="Search blogs or articles..." 
          class="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black text-sm"
        />
      </div>
      <button class="w-full sm:w-auto bg-black text-white px-6 py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
        </svg>
        <span class="text-sm font-medium">Filter</span>
      </button>
    </div>
  </div>

  <!-- Featured Section -->
  <div class="mb-24">
    <h2 class="text-2xl font-bold mb-8">Featured</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      <div>
        <span class="inline-block bg-gray-100 text-gray-600 text-xs font-semibold px-3 py-1 rounded-full mb-6">Education</span>
        <h3 class="text-3xl md:text-4xl font-extrabold leading-tight mb-6">Education Initiative in Rural Kathmandu</h3>
        <p class="text-gray-500 text-sm md:text-base leading-relaxed mb-8">
          Bringing quality education to underprivileged children in the remote villages of 
          Kathmandu district. Our mission is to empower young minds with knowledge and 
          skills for a better future.
        </p>
        <div class="flex flex-wrap items-center gap-4">
          <button class="bg-black text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-gray-800 transition-colors">
            <span class="text-sm font-medium">Read More</span>
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <button class="border border-gray-200 text-black px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-gray-50 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
            <span class="text-sm font-medium">Share</span>
          </button>
        </div>
      </div>
      <div class="h-[400px] bg-gray-100 rounded-xl overflow-hidden relative">
        <img src="/blog/blog1.png" alt="Education Initiative in Rural Kathmandu" class="w-full h-full object-cover" />
      </div>
    </div>
  </div>

  <!-- Latest Stories Section -->
  <div class="mb-24">
    <h2 class="text-2xl font-bold mb-8">Latest Stories</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      
      <!-- Card 1 -->
      <div class="bg-gray-50 rounded-xl overflow-hidden flex flex-col group cursor-pointer hover:shadow-lg transition-shadow">
        <div class="h-48 bg-gray-200 relative overflow-hidden">
          <img src="/blog/blog2.jpg" alt="Healthcare Support Program" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        </div>
        <div class="p-6 flex flex-col flex-grow">
          <div class="mb-4">
            <span class="inline-block bg-green-100 text-green-700 text-[11px] font-bold px-3 py-1 rounded-full">Health Care</span>
          </div>
          <h3 class="font-bold text-lg mb-3">Healthcare Support Program Launches</h3>
          <p class="text-gray-500 text-sm mb-6 flex-grow leading-relaxed">
            We are excited to announce the launch of our comprehensive healthcare support program...
          </p>
          <div class="flex items-center justify-between text-xs text-gray-400 mt-auto">
            <span>November 10, 2024</span>
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </div>
      </div>

      <!-- Card 2 -->
      <div class="bg-gray-50 rounded-xl overflow-hidden flex flex-col group cursor-pointer hover:shadow-lg transition-shadow">
        <div class="h-48 bg-gray-200 relative overflow-hidden">
          <img src="/blog/blog3.jpg" alt="Community Water Project" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        </div>
        <div class="p-6 flex flex-col flex-grow">
          <div class="mb-4">
            <span class="inline-block bg-blue-100 text-blue-700 text-[11px] font-bold px-3 py-1 rounded-full">Infrastructure</span>
          </div>
          <h3 class="font-bold text-lg mb-3">Community Water Project Success</h3>
          <p class="text-gray-500 text-sm mb-6 flex-grow leading-relaxed">
            Our latest water sustainability project has provided clean drinking water to 15 villages...
          </p>
          <div class="flex items-center justify-between text-xs text-gray-400 mt-auto">
            <span>November 5, 2024</span>
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </div>
      </div>

    </div>
  </div>

  <!-- Support This Project Section -->
  <div class="text-center max-w-3xl mx-auto py-12 border-t border-gray-100">
    <h2 class="text-2xl font-bold mb-4">Support This Project</h2>
    <p class="text-gray-500 text-sm leading-relaxed mb-8">
      Your contribution can help us expand this project and reach even more children and 
      families in need. Every donation makes a direct impact on the lives of those we serve.
    </p>
    <div class="flex flex-wrap justify-center items-center gap-4">
      <button class="bg-black text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors">
        Donate to This Project
      </button>
      <button class="border border-gray-200 text-black px-6 py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
        <span class="text-sm font-medium">Download Report</span>
      </button>
      <button class="border border-gray-200 text-black px-6 py-3 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
        Volunteer With Us
      </button>
    </div>
  </div>

</div>
