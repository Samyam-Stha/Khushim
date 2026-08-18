<script lang="ts">
	import './layout.css';
	import { page } from '$app/stores';

	const { children } = $props();

	let email = $state('');
	let mobileMenuOpen = $state(false);

	function handleNewsletterSubmit(e: Event) {
		e.preventDefault();
		console.log('Newsletter signup:', email);
		email = '';
	}

	function toggleMobileMenu() {
		mobileMenuOpen = !mobileMenuOpen;
	}

	function closeMobileMenu() {
		mobileMenuOpen = false;
	}

	function isActive(path: string) {
		return $page.url.pathname === path;
	}
</script>

<svelte:head>
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		href="https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap"
		rel="stylesheet"
	/>
</svelte:head>

<div class="flex flex-col justify-between min-h-screen">
	<nav class="navbar flex justify-between items-center px-6 md:px-8 py-4 relative">
		<a href="/" class="font-bold text-lg md:text-xl">Khushimwelfare</a>

		<!-- Desktop Navigation -->
		<div class="nav-links absolute left-1/2 -translate-x-1/2 flex gap-6 md:gap-8 max-md:hidden">
			<a href="/about" class="text-sm md:text-lg {isActive('/about') ? 'text-blue-600 font-semibold' : ''}">About</a>
			<a href="/work" class="text-sm md:text-lg {isActive('/work') ? 'text-blue-600 font-semibold' : ''}">Our Work</a>
			<a href="/shop" class="text-sm md:text-lg {isActive('/shop') ? 'text-blue-600 font-semibold' : ''}">Shop</a>
			<a href="/blog" class="text-sm md:text-lg {isActive('/blog') ? 'text-blue-600 font-semibold' : ''}">Blog</a>
			<a href="/contact" class="text-sm md:text-lg {isActive('/contact') ? 'text-blue-600 font-semibold' : ''}">Contact</a>
		</div>

		<!-- Desktop Actions -->
		<div class="nav-actions flex items-center gap-3 md:gap-4">
			<a href="/login" class="text-sm md:text-lg max-md:hidden">Login</a>
			<button class="bg-black text-white px-4 md:px-5 py-2 md:py-2.5 rounded-lg text-sm font-medium max-md:hidden">Donate</button>
			
			<!-- Hamburger Menu Button (Mobile Only) -->
			<button
				onclick={toggleMobileMenu}
				class="md:hidden flex flex-col gap-1.5 w-6 h-6 justify-center items-center z-50"
				aria-label="Toggle menu"
			>
				<span class="w-6 h-0.5 bg-black transition-all duration-300 {mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}"></span>
				<span class="w-6 h-0.5 bg-black transition-all duration-300 {mobileMenuOpen ? 'opacity-0' : ''}"></span>
				<span class="w-6 h-0.5 bg-black transition-all duration-300 {mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}"></span>
			</button>
		</div>
	</nav>

	<!-- Mobile Menu Overlay -->
	{#if mobileMenuOpen}
		<div
			class="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
			onclick={closeMobileMenu}
			onkeydown={(e) => e.key === 'Escape' && closeMobileMenu()}
			role="button"
			tabindex="-1"
			aria-label="Close menu"
		></div>
	{/if}

	<!-- Mobile Menu Slide-in -->
	<div
		class="fixed top-0 right-0 h-full w-64 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out z-50 md:hidden {mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}"
	>
		<div class="flex flex-col gap-6 p-8 pt-20">
			<a href="/about" onclick={closeMobileMenu} class="text-lg font-medium hover:text-gray-600 transition-colors">About</a>
			<a href="/work" onclick={closeMobileMenu} class="text-lg font-medium hover:text-gray-600 transition-colors">Our Work</a>
			<a href="/shop" onclick={closeMobileMenu} class="text-lg font-medium hover:text-gray-600 transition-colors">Shop</a>
			<a href="/blog" onclick={closeMobileMenu} class="text-lg font-medium hover:text-gray-600 transition-colors">Blog</a>
			<a href="/contact" onclick={closeMobileMenu} class="text-lg font-medium hover:text-gray-600 transition-colors {isActive('/contact') ? 'text-blue-600 font-semibold' : ''}">Contact</a>
			
			<hr class="border-gray-200 my-2" />
			
			<a href="/login" onclick={closeMobileMenu} class="text-lg font-medium hover:text-gray-600 transition-colors">Login</a>
			<button class="bg-black text-white px-5 py-3 rounded-lg text-base font-medium hover:bg-gray-800 transition-colors">
				Donate
			</button>
		</div>
	</div>


	<main>
		{@render children()}
	</main>

	<footer class="bg-black text-white py-12 md:py-16 px-8 md:px-20">
		<div class="max-w-7xl mx-auto">
			<!-- Footer Content -->
			<div class="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-8">
				<!-- Brand & Newsletter -->
				<div class="flex flex-col gap-4">
					<h3 class="text-2xl md:text-3xl font-bold">khushimwelfare</h3>
					<p class="text-sm text-gray-400">
						Be sure to reach out to us if you have any questions.
					</p>
					<form onsubmit={handleNewsletterSubmit} class="flex gap-2 mt-2">
						<input
							type="email"
							placeholder="Your email"
							bind:value={email}
							required
							class="flex-1 px-4 py-2.5 bg-white text-black rounded-lg focus:outline-none focus:ring-2 focus:ring-white text-sm"
						/>
						<button
							type="submit"
							class="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2.5 rounded-lg transition-colors"
							aria-label="Subscribe to newsletter"
						>
							<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
								<path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
							</svg>
						</button>
					</form>
				</div>

				<!-- Support Links -->
				<div class="flex flex-col gap-4">
					<h4 class="text-lg font-semibold text-gray-400">Support</h4>
					<div class="flex flex-col gap-3">
						<a href="/contact" class="text-white hover:text-gray-300 transition-colors font-medium">Contact us</a>
						<a href="/faqs" class="text-white hover:text-gray-300 transition-colors font-medium">FAQs</a>
						<a href="/mission" class="text-white hover:text-gray-300 transition-colors font-medium">Our mission</a>
					</div>
				</div>

				<!-- About Links -->
				<div class="flex flex-col gap-4">
					<h4 class="text-lg font-semibold text-gray-400">About</h4>
					<div class="flex flex-col gap-3">
						<a href="/about" class="text-white hover:text-gray-300 transition-colors font-medium">#khushimwelfare</a>
						<a href="mailto:info@khushimwelfare.com" class="text-white hover:text-gray-300 transition-colors font-medium">info@khushimwelfare.com</a>
						<a href="tel:01-01312312" class="text-white hover:text-gray-300 transition-colors font-medium">01-01312312</a>
					</div>
				</div>
			</div>

			<!-- Divider -->
			<hr class="border-t border-gray-700 mb-6" />

			<!-- Copyright -->
			<div class="text-center text-sm text-gray-400">
				<p>© 2026 Khushimwelfare. All rights reserved.</p>
			</div>
		</div>
	</footer>
</div>
