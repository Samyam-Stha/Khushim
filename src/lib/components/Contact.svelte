<script lang="ts">
	let title = 'Get in Touch';
	let description =
		"Have a question, feedback, or want to get involved? We'd love to hear from you.";

	let formData = {
		name: '',
		email: '',
		message: ''
	};

	function handleSubmit(e: Event) {
		e.preventDefault();
		// Handle form submission here
		console.log('Form submitted:', formData);
	}
</script>

<section class="py-8 md:py-16">
	<div class="max-w-2xl mx-auto flex flex-col gap-6 md:gap-8">
		<!-- Header -->
		<div class="text-center flex flex-col gap-3">
			<h2 class="text-3xl md:text-4xl lg:text-5xl font-bold">
				{title}
			</h2>
			<p class="text-sm md:text-base text-gray-600">
				{description}
			</p>
		</div>

		<!-- Contact Form -->
		<form on:submit={handleSubmit} class="flex flex-col gap-4">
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
</section>
