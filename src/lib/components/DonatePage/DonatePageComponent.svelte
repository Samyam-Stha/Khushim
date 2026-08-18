<script lang="ts">
  let selectedAmount = "1000";
  let customAmount = "";
  
  function selectAmount(amount: string) {
    selectedAmount = amount;
    customAmount = "";
  }
</script>

<div class="py-16 md:py-24 px-6 font-['Outfit']">
  <div class="max-w-3xl mx-auto">
    <!-- Page Header -->
    <div class="text-center mb-12">
      <h1 class="text-3xl md:text-5xl font-extrabold mb-4 text-gray-900">Make a Difference Today</h1>
      <p class="text-gray-500 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
        Your generous donation helps us continue our mission to support those in need. Every contribution makes a real impact.
      </p>
    </div>

    <!-- Donation Form Card -->
    <div class="bg-white border border-gray-200 rounded-xl p-6 md:p-10 shadow-sm mb-10">
      <div class="mb-8">
        <h2 class="text-xl font-bold text-gray-900 mb-1">Donation Details</h2>
        <p class="text-xs md:text-sm text-gray-500">Fill in your information below to complete your donation</p>
      </div>

      <form class="flex flex-col gap-6">
        
        <!-- Full Name -->
        <div>
          <label class="block text-xs font-bold text-gray-900 uppercase tracking-wide mb-2">Full Name *</label>
          <input 
            type="text" 
            placeholder="Enter your full name" 
            required
            class="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black text-sm text-gray-900"
          />
        </div>

        <!-- Email Address -->
        <div>
          <label class="block text-xs font-bold text-gray-900 uppercase tracking-wide mb-2">Email Address *</label>
          <input 
            type="email" 
            placeholder="your.email@example.com" 
            required
            class="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black text-sm text-gray-900"
          />
        </div>

        <!-- Phone Number -->
        <div>
          <label class="block text-xs font-bold text-gray-900 uppercase tracking-wide mb-2">Phone Number *</label>
          <input 
            type="tel" 
            placeholder="+91 XXXXX XXXXX" 
            required
            class="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black text-sm text-gray-900"
          />
        </div>

        <hr class="border-gray-100 my-2" />

        <!-- Donation Amount section -->
        <div>
          <label class="block text-xs font-bold text-gray-900 uppercase tracking-wide mb-4">Donation Amount (Rs) *</label>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
            {#each ["500", "1000", "2500", "5000"] as amount}
              <button 
                type="button"
                on:click={() => selectAmount(amount)}
                class="py-3 px-4 border rounded-lg text-sm font-medium transition-colors {selectedAmount === amount && !customAmount ? 'border-black bg-black text-white' : 'border-gray-200 text-gray-700 hover:border-gray-300'}"
              >
                {amount}
              </button>
            {/each}
          </div>
          
          <div>
            <label class="block text-xs text-gray-600 mb-2">Or enter custom amount</label>
            <input 
              type="number" 
              placeholder="Enter amount in Rupees"
              bind:value={customAmount}
              on:input={() => selectedAmount = ""}
              class="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black text-sm text-gray-900"
            />
          </div>
        </div>

        <!-- Message -->
        <div>
          <label class="block text-xs font-bold text-gray-900 uppercase tracking-wide mb-2">Message (Optional)</label>
          <textarea 
            placeholder="Leave a message of support..." 
            rows="3"
            class="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black text-sm text-gray-900 resize-none"
          ></textarea>
        </div>

        <!-- Submit Button -->
        <button type="submit" class="w-full bg-[#111] text-white py-4 rounded-lg font-bold hover:bg-black transition-colors mt-2">
          Complete Donation
        </button>

        <!-- Terms text -->
        <p class="text-[11px] text-gray-400 text-center leading-relaxed mt-2 max-w-lg mx-auto">
          By donating, you agree to our terms and conditions. Your donation is secure and will be used to support our welfare programs.
        </p>

      </form>
    </div>

    <!-- Trust Badges -->
    <div class="text-center flex flex-col items-center">
      <p class="text-xs text-gray-500 mb-6">Khushimwelfare is a registered non-profit organization</p>
      
      <div class="flex flex-wrap justify-center items-center gap-6 md:gap-10">
        <!-- Secure Payment -->
        <div class="flex items-center gap-2 text-gray-500">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          <span class="text-xs font-medium">Secure Payment</span>
        </div>
        
        <!-- 100% Transparent -->
        <div class="flex items-center gap-2 text-gray-500">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <span class="text-xs font-medium">100% Transparent</span>
        </div>

        <!-- Tax Deductible -->
        <div class="flex items-center gap-2 text-gray-500">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          <span class="text-xs font-medium">Tax Deductible</span>
        </div>
      </div>
    </div>
    
  </div>
</div>
