<script lang="ts">
	export let title = 'About Khushimwelfare';
	export let description1 =
		'Khushimwelfare is a non-profit organization dedicated to improving the lives of those in need. We work to provide essential resources, education, and support to communities across Nepal.';
	export let description2 =
		'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.';
</script>

<section class="flex flex-col items-center gap-8 md:gap-16 md:flex-row py-8 md:py-16 relative">
	<div class="flex flex-col gap-4 md:gap-6 md:order-2 md:w-1/2 animate-slide-in-right">
		<h1 class="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
			{title}
		</h1>
		<div class="flex flex-col gap-4 text-sm md:text-lg leading-relaxed">
			<p class="text-gray-800">
				{description1}
			</p>
			<p class="text-gray-600">
				{description2}
			</p>
			<div class="pt-2">
				<a href="/about" class="text-black font-semibold hover:text-orange-600 transition-colors inline-flex items-center gap-2 group">
					Read full story 
					<svg class="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
				</a>
			</div>
		</div>
	</div>
	<div class="w-full md:w-1/2 animate-slide-in-left">
		<div class="relative group">
			<img
				src="/hero-2.png"
				alt="Man and boy with soccer ball"
				class="w-full aspect-square object-cover rounded-3xl md:rounded-[2rem] shadow-xl transition-transform duration-500 group-hover:scale-[1.02]"
			/>
			<div class="absolute inset-0 rounded-3xl md:rounded-[2rem] ring-1 ring-black/5 group-hover:ring-black/10 transition-all"></div>
		</div>
	</div>
</section>
