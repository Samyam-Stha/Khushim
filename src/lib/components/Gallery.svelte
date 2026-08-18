<script lang="ts">
	export let title = 'Capturing the Moments That Matter';
	export let description =
		'Explore our work and witness the transformative impact of our work through the lens of our dedicated team.';
	export let image = '/hero-4.png';
</script>

<section class="py-8 md:py-16">
	<div class="flex flex-col gap-6 md:gap-8">
		<!-- Header -->
		<div class="flex flex-col gap-3 text-center md:text-left animate-fade-in">
			<h2 class="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
				{title}
			</h2>
			<p class="text-sm md:text-lg leading-relaxed max-w-4xl text-gray-700">
				{description}
			</p>
		</div>

		<!-- Large Image -->
		<div class="w-full relative group overflow-hidden rounded-3xl md:rounded-[2rem] shadow-2xl animate-scale-in">
			<img
				src={image}
				alt="Happy children from Nepal community"
				class="w-full object-cover aspect-video md:aspect-[21/9] transform transition-transform duration-700 group-hover:scale-105"
			/>
			<!-- Gradient Overlay -->
			<div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500"></div>
			
			<!-- Floating Badge -->
			<div class="absolute bottom-6 left-6 md:bottom-10 md:left-10 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-2xl px-6 py-3 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
				<p class="font-medium text-sm md:text-base">📍 Bandipur, Nepal</p>
			</div>
		</div>
	</div>
</section>
