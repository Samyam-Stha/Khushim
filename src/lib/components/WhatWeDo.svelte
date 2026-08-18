<script lang="ts">
	export let title = 'What We Do';
	export let subtitle = 'Flexible to Community Needs';
	export let description =
		'Navigate the ever-evolving challenges of community welfare effortlessly. We provide comprehensive solutions across education, health, empowerment, and sustainable development initiatives.';
</script>

<section class="flex flex-col md:flex-row gap-8 md:gap-16 py-8 md:py-16 items-center">
	<!-- Left Column: Text Content -->
	<div class="flex flex-col gap-6 md:gap-8 md:w-1/2 animate-fade-in">
		<div class="flex flex-col gap-4">
			<h2 class="text-sm font-bold uppercase tracking-widest text-orange-600 mb-1">
				{title}
			</h2>

			<h3 class="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
				{subtitle}
			</h3>

			<p class="text-sm md:text-lg leading-relaxed text-gray-700">
				{description}
			</p>
		</div>

		<!-- Focus Areas -->
		<div class="flex flex-col gap-4 mt-2">
			<div class="group p-4 -mx-4 rounded-2xl hover:bg-gray-50 transition-colors duration-300">
				<div class="flex flex-col gap-2">
					<h4 class="text-lg md:text-xl font-bold flex items-center gap-3">
						<span class="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-sm">1</span>
						Education and Skill development
					</h4>
					<p class="text-sm md:text-base leading-relaxed text-gray-600 pl-11">
						Empowering children through quality education programs, vocational training, and
						literacy initiatives that build brighter futures for entire communities.
					</p>
				</div>
			</div>

			<div class="group p-4 -mx-4 rounded-2xl hover:bg-gray-50 transition-colors duration-300">
				<div class="flex flex-col gap-2">
					<h4 class="text-lg md:text-xl font-bold flex items-center gap-3">
						<span class="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm">2</span>
						Healthcare & Nutrition
					</h4>
					<p class="text-sm md:text-base leading-relaxed text-gray-600 pl-11">
						Providing essential healthcare services, nutrition programs, and health awareness
						campaigns to ensure every community member has access to basic wellness support.
					</p>
				</div>
			</div>
		</div>
	</div>

	<!-- Right Column: Image -->
	<div class="md:w-1/2 flex items-center animate-fade-in" style="animation-delay: 0.2s;">
		<div class="relative group w-full">
			<img
				src="/what-we-do.png"
				alt="Children walking in rural Nepal"
				class="w-full rounded-3xl md:rounded-[2rem] object-cover shadow-2xl transition-transform duration-500 group-hover:scale-[1.01]"
			/>
			<!-- Decorative elements -->
			<div class="absolute -bottom-6 -left-6 w-24 h-24 bg-orange-500/10 rounded-full blur-2xl -z-10"></div>
			<div class="absolute -top-6 -right-6 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -z-10"></div>
		</div>
	</div>
</section>

