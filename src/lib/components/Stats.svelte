<script lang="ts">
	export let title = 'Working to make future of our children better!';

	const stats = [
		{
			number: '3',
			label: 'Destinations',
			color: 'text-black',
			bg: 'bg-orange-50'
		},
		{
			number: '12',
			label: 'Current Members',
			color: 'text-black', 
			bg: 'bg-blue-50'
		},
		{
			number: '3',
			label: 'Schools helped',
			color: 'text-black',
			bg: 'bg-green-50'
		}
	];
</script>

<section class="py-8 md:py-16 relative overflow-hidden">
	<!-- Background decoration -->
	<div class="absolute inset-0  -z-10 rounded-[3rem] transform skew-y-1"></div>

	<div class="flex flex-col gap-8 md:gap-16">
		<!-- Title -->
		<h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-center max-w-4xl mx-auto leading-tight tracking-tight">
			{title}
		</h2>

		<!-- Statistics Grid -->
		<div class="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
			{#each stats as stat, i}
				<div class="group bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 animate-fade-in" style="animation-delay: {i * 0.1}s;">
					<div class="flex flex-col items-center gap-4">
						<div class="text-6xl md:text-7xl lg:text-8xl font-black {stat.color} transition-transform duration-500 group-hover:scale-110">
							{stat.number}
						</div>
						<div class="text-lg md:text-xl font-bold text-gray-800 uppercase tracking-wide opacity-80 group-hover:opacity-100 transition-opacity">
							{stat.label}
						</div>
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>
