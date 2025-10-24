<template>
  <div class="grid grid-cols-3 h-screen">
    <div class="bg-[#d9d9d9] h-full"></div>
    <div class="bg-[#83bb8f] h-full"></div>
    <div class="bg-[#d9d9d9] h-full"></div>
  </div>
  <div class="absolute inset-0 flex flex-col items-center justify-center">
    <span
      class="hidden lg:block absolute bg-[#83bb8f] mr-[50rem] mb-[12rem] rounded-2xl px-4"
      data-aos="fade-right"
    >
      <UIcon name="i-lucide-move-right" class="text-black" size="45" />
    </span>
    <span
      class="hidden lg:block absolute bg-[#83bb8f] ml-[50rem] mt-[24rem] rounded-2xl px-3"
      data-aos="fade-left"
    >
      <UIcon name="i-lucide-move-left" class="text-black" size="45" />
    </span>
    <h1
      class="sm:text-8xl md:text-9xl sm:absolute font-bold font-['Glue_Gun'] tracking-wider"
      data-aos="fade-down"
      data-aos-easing="linear"
      data-aos-duration="500"
      data-aos-delay="500"
    >
      Comming Soon
    </h1>
    <h1
      class="sm:text-8xl md:text-9xl sm:mt-[5rem] md:mt-[7rem] absolute opacity-50 text-gray-700 font-bold font-['Glue_Gun'] tracking-wider"
      data-aos="fade-down"
      data-aos-easing="linear"
      data-aos-duration="500"
      data-aos-delay="1000"
    >
      Comming Soon
    </h1>
    <h1
      class="sm:text-8xl md:text-9xl sm:mt-[12rem] md:mt-[14rem] absolute text-black font-bold font-['Glue_Gun'] tracking-wider"
      data-aos="fade-down"
      data-aos-easing="linear"
      data-aos-duration="500"
      data-aos-delay="1500"
    >
      Comming Soon
    </h1>
  </div>
</template>
