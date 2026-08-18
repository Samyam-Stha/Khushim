<script lang="ts">
	export let title = 'Our Projects';
	export let description =
		'Khushimwelfare is committed to making a positive impact in the communities we serve. Explore our diverse range of projects and initiatives.';

	const projects = [
		{
			image: '/project-school.png',
			title: 'Notre Dame Secondary School, Bandipur',
			year: '2020'
		},
		{
			image: '/project-health.png',
			title: 'Notre Dame Secondary School, Bandipur',
			year: '2020'
		},
		{
			image: '/project-community.png',
			title: 'Notre Dame Secondary School, Bandipur',
			year: '2020'
		}
	];
</script>

<section class="py-8 md:py-16">
	<!-- Header -->
	<div class="text-center mb-8 md:mb-12 max-w-3xl mx-auto">
		<h2 class="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 tracking-tight">
			{title}
		</h2>
		<p class="text-sm md:text-lg leading-relaxed text-gray-700">
			{description}
		</p>
	</div>

	<!-- Project Cards Grid -->
	<div class="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-8">
		{#each projects as project, i}
			<div class="group bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-fade-in" style="animation-delay: {i * 0.1}s;">
				<div class="aspect-video overflow-hidden relative">
					<img
						src={project.image}
						alt={project.title}
						class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
					/>
					<div class="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
				</div>
				<div class="p-6 flex flex-col gap-2">
					<h3 class="text-lg md:text-xl font-bold group-hover:text-orange-600 transition-colors">
						{project.title}
					</h3>
					<p class="text-sm md:text-base text-gray-600 flex items-center gap-2">
						<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
						</svg>
						{project.year}
					</p>
				</div>
			</div>
		{/each}
	</div>

	<!-- See More Button -->
	<div class="flex justify-end">
		<button
			class="group bg-black text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-900 transition-all hover:shadow-lg hover:scale-105 active:scale-100 flex items-center gap-2"
		>
			<span>See More</span>
			<svg class="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
			</svg>
		</button>
	</div>
</section>

