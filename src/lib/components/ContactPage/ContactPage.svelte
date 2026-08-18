<script lang="ts">
	let formData = {
		name: '',
		email: '',
		message: ''
	};

	function handleSubmit(e: Event) {
		e.preventDefault();
		console.log('Form submitted:', formData);
		// Reset form
		formData = { name: '', email: '', message: '' };
	}
</script>

<div class="flex flex-col">
	<!-- Your Help Matters Section -->
	<section class="py-12 md:py-20 px-6 md:px-20">
		<div class="max-w-7xl mx-auto">
			<div class="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
				<!-- Left Column: Text Content -->
				<div class="flex flex-col gap-6">
					<h1 class="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
						Your Help Matters
					</h1>
					<p class="text-base md:text-lg text-gray-700 leading-relaxed">
						Your donation will provide essential resources like smart supplies, nutritious meals, and healthcare, giving them children the opportunity to thrive. Together, we can ensure a brighter future for those who need it most.
					</p>
					<button class="bg-black text-white px-8 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors w-fit">
						Donate Now
					</button>
				</div>

				<!-- Right Column: Illustration -->
				<div class="relative flex items-center justify-center">
					<div class="w-full h-96 md:h-[500px] rounded-2xl overflow-hidden" style="background: linear-gradient(135deg, #E8D5FF 0%, #D4B5FF 50%, #C19AFF 100%); position: relative;">
						<!-- Cloud shapes -->
						<div class="absolute top-10 left-10 w-24 h-16 bg-white/30 rounded-full blur-xl"></div>
						<div class="absolute top-32 right-16 w-32 h-20 bg-white/30 rounded-full blur-xl"></div>
						<div class="absolute bottom-20 left-20 w-28 h-18 bg-white/30 rounded-full blur-xl"></div>
						
						<!-- Hands illustration - using SVG -->
						<div class="absolute inset-0 flex items-center justify-center p-8">
							<svg viewBox="0 0 500 400" class="w-full h-full max-w-md" xmlns="http://www.w3.org/2000/svg">
								<!-- Left hand (cupping from left) -->
								<path d="M 100 180 Q 70 160 60 190 Q 50 220 80 250 Q 110 280 140 270 Q 170 260 180 240 Q 190 220 170 200 Q 150 180 120 180 Z" fill="#D4A574" opacity="0.95"/>
								<path d="M 100 180 Q 90 170 85 175 Q 80 180 90 190 Z" fill="#C8965A"/>
								
								<!-- Right hand (cupping from right) -->
								<path d="M 400 180 Q 430 160 440 190 Q 450 220 420 250 Q 390 280 360 270 Q 330 260 320 240 Q 310 220 330 200 Q 350 180 380 180 Z" fill="#D4A574" opacity="0.95"/>
								<path d="M 400 180 Q 410 170 415 175 Q 420 180 410 190 Z" fill="#C8965A"/>
								
								<!-- Children being held -->
								<!-- Child 1 (left, red shirt) -->
								<circle cx="180" cy="200" r="28" fill="#F5D7D7"/>
								<circle cx="175" cy="195" r="3" fill="#333"/>
								<circle cx="185" cy="195" r="3" fill="#333"/>
								<path d="M 175 205 Q 180 210 185 205" stroke="#333" stroke-width="2" fill="none"/>
								<rect x="165" y="225" width="30" height="45" rx="8" fill="#FF6B6B"/>
								
								<!-- Child 2 (center-left, blue shirt) -->
								<circle cx="240" cy="180" r="28" fill="#D7E5F5"/>
								<circle cx="235" cy="175" r="3" fill="#333"/>
								<circle cx="245" cy="175" r="3" fill="#333"/>
								<path d="M 235 185 Q 240 190 245 185" stroke="#333" stroke-width="2" fill="none"/>
								<rect x="225" y="205" width="30" height="45" rx="8" fill="#4ECDC4"/>
								
								<!-- Child 3 (center-right, yellow shirt) -->
								<circle cx="300" cy="200" r="28" fill="#F5F0D7"/>
								<circle cx="295" cy="195" r="3" fill="#333"/>
								<circle cx="305" cy="195" r="3" fill="#333"/>
								<path d="M 295 205 Q 300 210 305 205" stroke="#333" stroke-width="2" fill="none"/>
								<rect x="285" y="225" width="30" height="45" rx="8" fill="#FFE66D"/>
								
								<!-- Child 4 (right, pink shirt) -->
								<circle cx="260" cy="230" r="28" fill="#F5D7E5"/>
								<circle cx="255" cy="225" r="3" fill="#333"/>
								<circle cx="265" cy="225" r="3" fill="#333"/>
								<path d="M 255 235 Q 260 240 265 235" stroke="#333" stroke-width="2" fill="none"/>
								<rect x="245" y="255" width="30" height="45" rx="8" fill="#FF8B94"/>
							</svg>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- Get in Touch Section -->
	<section class="py-12 md:py-20 px-6 md:px-20 bg-white">
		<div class="max-w-3xl mx-auto">
			<div class="flex flex-col gap-6 md:gap-8">
				<!-- Header -->
				<div class="text-center flex flex-col gap-4">
					<h2 class="text-3xl md:text-4xl lg:text-5xl font-bold">
						Get in Touch
					</h2>
					<p class="text-base md:text-lg text-gray-600">
						Have a question or want to get involved? We'd love to hear from you!
					</p>
				</div>

				<!-- Contact Form -->
				<form on:submit={handleSubmit} class="flex flex-col gap-4 md:gap-6">
					<!-- Name and Email Row -->
					<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
						<input
							type="text"
							placeholder="Name"
							bind:value={formData.name}
							required
							class="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
						/>
						<input
							type="email"
							placeholder="Email"
							bind:value={formData.email}
							required
							class="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
						/>
					</div>

					<!-- Message Textarea -->
					<textarea
						placeholder="Message"
						bind:value={formData.message}
						required
						rows="6"
						class="px-4 py-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
					></textarea>

					<!-- Submit Button -->
					<div class="flex justify-center mt-2">
						<button
							type="submit"
							class="bg-black text-white px-8 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors"
						>
							Submit
						</button>
					</div>
				</form>
			</div>
		</div>
	</section>

	<!-- Contact Information and Map Section -->
	<section class="py-12 md:py-20 px-6 md:px-20 bg-gray-50">
		<div class="max-w-7xl mx-auto">
			<div class="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
				<!-- Left Column: Map -->
				<div class="w-full h-96 md:h-[500px] rounded-lg overflow-hidden shadow-lg">
					<iframe
						src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.1234567890123!2d85.3123456!3d27.6789012!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb199a0b0b0b0b%3A0x0b0b0b0b0b0b0b0b!2sKupandole%2C%20Lalitpur!5e0!3m2!1sen!2snp!4v1234567890123!5m2!1sen!2snp"
						width="100%"
						height="100%"
						style="border:0;"
						allowfullscreen=""
						loading="lazy"
						referrerpolicy="no-referrer-when-downgrade"
						title="Khushimwelfare Location"
					></iframe>
				</div>

				<!-- Right Column: Contact Information -->
				<div class="flex flex-col gap-8 md:gap-10">
					<div>
						<h2 class="text-3xl md:text-4xl font-bold mb-6">Contact Us</h2>
						<div class="flex flex-col gap-6">
							<!-- Address -->
							<div class="flex items-start gap-4">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									class="h-6 w-6 text-black mt-1 flex-shrink-0"
									fill="none"
									viewBox="0 0 24 24"
									stroke="currentColor"
								>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
									/>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
									/>
								</svg>
								<p class="text-base md:text-lg text-gray-700">Kupandole, Lalitpur</p>
							</div>

							<!-- Phone -->
							<div class="flex items-start gap-4">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									class="h-6 w-6 text-black mt-1 flex-shrink-0"
									fill="none"
									viewBox="0 0 24 24"
									stroke="currentColor"
								>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
									/>
								</svg>
								<a href="tel:01-4421312" class="text-base md:text-lg text-gray-700 hover:text-black transition-colors">
									01-4421312
								</a>
							</div>

							<!-- Email -->
							<div class="flex items-start gap-4">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									class="h-6 w-6 text-black mt-1 flex-shrink-0"
									fill="none"
									viewBox="0 0 24 24"
									stroke="currentColor"
								>
									<path
										stroke-linecap="round"
										stroke-linejoin="round"
										stroke-width="2"
										d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
									/>
								</svg>
								<a href="mailto:info@khushimwelfare.com" class="text-base md:text-lg text-gray-700 hover:text-black transition-colors">
									info@khushimwelfare.com
								</a>
							</div>
						</div>
					</div>

					<!-- Follow Us Section -->
					<div>
						<h3 class="text-2xl md:text-3xl font-bold mb-6">Follow Us</h3>
						<div class="flex gap-4">
							<!-- Twitter/X -->
							<a
								href="https://twitter.com/khushimwelfare"
								target="_blank"
								rel="noopener noreferrer"
								class="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-200 transition-colors"
								aria-label="Twitter"
							>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									class="h-6 w-6"
									fill="currentColor"
									viewBox="0 0 24 24"
								>
									<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
								</svg>
							</a>

							<!-- Instagram -->
							<a
								href="https://instagram.com/khushimwelfare"
								target="_blank"
								rel="noopener noreferrer"
								class="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-200 transition-colors"
								aria-label="Instagram"
							>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									class="h-6 w-6"
									fill="currentColor"
									viewBox="0 0 24 24"
								>
									<path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
								</svg>
							</a>

							<!-- YouTube -->
							<a
								href="https://youtube.com/@khushimwelfare"
								target="_blank"
								rel="noopener noreferrer"
								class="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-200 transition-colors"
								aria-label="YouTube"
							>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									class="h-6 w-6"
									fill="currentColor"
									viewBox="0 0 24 24"
								>
									<path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
								</svg>
							</a>

							<!-- LinkedIn -->
							<a
								href="https://linkedin.com/company/khushimwelfare"
								target="_blank"
								rel="noopener noreferrer"
								class="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-200 transition-colors"
								aria-label="LinkedIn"
							>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									class="h-6 w-6"
									fill="currentColor"
									viewBox="0 0 24 24"
								>
									<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
								</svg>
							</a>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>
</div>

