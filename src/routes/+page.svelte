<script lang="ts">
	import Hero from '$lib/components/Hero.svelte';
	import About from '$lib/components/About.svelte';
	import WhatWeDo from '$lib/components/WhatWeDo.svelte';
	import Projects from '$lib/components/Projects.svelte';
	import Gallery from '$lib/components/Gallery.svelte';
	import Stats from '$lib/components/Stats.svelte';
	import Contact from '$lib/components/Contact.svelte';
</script>

<svelte:head>
	<title>Khushimwelfare | Empowering Communities in Nepal</title>
	<meta
		name="description"
		content="Khushimwelfare is a non-profit organization dedicated to improving the lives of those in need in Nepal through education and support."
	/>
</svelte:head>

<div class="p-8 md:px-20 md:py-14 flex flex-col gap-8 md:gap-12">
	<Hero />

	<div>
		<About />
	</div>

	<WhatWeDo />

	<div>
		<Projects />
	</div>

	<Gallery />

	<Stats />

	<Contact />
</div>
