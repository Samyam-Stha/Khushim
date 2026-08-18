<script lang="ts">
	export let description =
		'Khushimwelfare is a non-profit organization dedicated to improving the lives of those in need. We work to provide essential resources, education, and support to communities across Nepal.';
</script>

<section class="w-full gap-8 md:gap-16 md:flex md:items-center md:justify-between relative">
	<!-- Subtle background gradient -->
	<div class="absolute inset-0 bg-gradient-to-br from-orange-50/30 to-transparent rounded-3xl -z-10"></div>
	
	<div class="flex flex-col gap-4 md:gap-6 md:w-1/2 animate-fade-in">
		<h1 class="text-4xl leading-tight font-bold md:text-5xl lg:text-6xl tracking-tight">
			<span class="block">Empowering</span>
			<span class="block">Communities,</span>
			<span class="block bg-gradient-to-r from-black to-gray-600 bg-clip-text text-transparent">Transforming Lives</span>
		</h1>
		<p class="text-sm md:text-lg text-gray-700 leading-relaxed">
			{description}
		</p>
		<div class="flex gap-3 mt-2">
			<button class="group relative rounded-lg bg-black px-5 py-2.5 text-white text-sm font-medium overflow-hidden transition-all hover:shadow-lg hover:scale-105 active:scale-100"> 
				<span class="relative z-10">What We Do</span>
				<div class="absolute inset-0 bg-gradient-to-r from-gray-900 to-black opacity-0 group-hover:opacity-100 transition-opacity"></div>
			</button>
			<button class="rounded-lg border-2 border-black px-5 py-2.5 text-black text-sm font-medium hover:bg-black hover:text-white transition-all hover:shadow-md hover:scale-105 active:scale-100"> 
				Our Projects 
			</button>
		</div>
	</div>

	<div class="mt-8 md:mt-0 md:w-1/2 animate-fade-in" style="animation-delay: 0.2s;">
		<div class="relative group">
			<img
				src="/hero-1.png"
				alt="Children in Nepal community"
				class="w-full rounded-3xl md:rounded-[2rem] shadow-xl transition-transform duration-500 group-hover:scale-[1.02]"
			/>
			<div class="absolute inset-0 rounded-3xl md:rounded-[2rem] bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
		</div>
	</div>
</section>
