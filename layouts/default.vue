<script setup>
const headerRef = ref(null);
const isScrolled = ref(false);
const handleScroll = () => {
  isScrolled.value = window.scrollY > 0;
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});

// useHead
useHead({
  title: "Project SaaS",
  meta: [{ name: "description", content: "Your SaaS project description" }],
});
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <header
      ref="headerRef"
      :class="[
        'sticky top-0 z-10 bg-black/25 bg-clip-padding transition-all duration-700 mx-auto',
        isScrolled
          ? 'w-2/3 top-4 rounded-full px-4 backdrop-filter backdrop-blur-sm '
          : 'w-full',
      ]"
    >
      <div class="container mx-auto px-4 py-4">
        <div class="flex justify-between sm:text-sm md:text-lg">
          <h1 class="font-bold md:text-xl">Project SaaS</h1>
          <div>
            <ul class="flex space-x-4 items-center">
              <li><NuxtLink to="/">Home</NuxtLink></li>
              <li><NuxtLink to="/pricing">Pricing</NuxtLink></li>
              <li><NuxtLink to="/contact">Contact Us</NuxtLink></li>
            </ul>
          </div>
          <div>
            <ul class="flex space-x-4 items-center">
              <li><NuxtLink to="/register">Sign Up</NuxtLink></li>
              <li><NuxtLink to="/login">Login</NuxtLink></li>
            </ul>
          </div>
        </div>
      </div>
    </header>
    <USeparator v-if="!isScrolled" orientation="horizontal" />
    <main class="flex-1 container mx-auto">
      <slot />
    </main>
    <USeparator orientation="horizontal" class="mt-3" />

    <footer
      class="container mx-auto p-4 md:p-8 w-screen"
      data-aos="zoom-in"
      data-aos-duration="500"
    >
      <div
        class="absolute left-1/2 -translate-x-1/2 border w-7/8 mx-auto rounded-3xl overflow-hidden"
      >
        <div class="grid grid-cols-1 md:grid-cols-2">
          <div
            class="p-8 md:p-12 lg:p-16 flex flex-col justify-center text-white z-10"
          >
            <h2 class="text-4xl lg:text-5xl font-bold leading-tight">
              Try our app, free for 7 days
            </h2>
            <p class="text-base text-gray-300 mt-4 mb-8 max-w-md">
              Help your archive documents stay safe and manageable, right from
              your pocket.
            </p>
            <div class="flex flex-col w-fit sm:flex-row gap-4">
              <UButton
                icon="i-logos-google-play-icon"
                class="bg-black text-white hover:bg-gray-900 cursor-pointer rounded-xl justify-start md:w-[10rem]"
                size="lg"
              >
                <div class="flex flex-col text-left ml-2">
                  <span class="text-xs leading-tight font-medium"
                    >GET IT ON</span
                  >
                  <span class="text-md font-bold leading-tight"
                    >Google Play</span
                  >
                </div>
              </UButton>
              <UButton
                icon="i-simple-icons-apple"
                class="bg-black text-white hover:bg-gray-900 cursor-pointer rounded-xl justify-start md:w-[10rem]"
                size="lg"
              >
                <div class="flex flex-col text-left ml-2">
                  <span class="text-xs leading-tight font-medium"
                    >Download on the</span
                  >
                  <span class="text-md font-bold leading-tight">App Store</span>
                </div>
              </UButton>
            </div>
          </div>
        </div>

        <div
          class="absolute bottom-3 right-0 md:left-[20rem] md:bottom-30 lg:left-[25rem] w-1/2 lg:w-auto"
        >
          <img
            src="https://www.pngmart.com/files/21/iPhone-13-Pro-PNG-Photo.png"
            alt="Phone showing the app"
            class="object-contain"
          />
        </div>
      </div>
    </footer>
  </div>
</template>
