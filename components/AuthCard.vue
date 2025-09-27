<script setup>
const show = ref(false);
const password = ref("");
const props = defineProps({
  mode: {
    type: String,
    default: "register",
  },
});
const emit = defineEmits(["switch-mode"]);
const switchMode = (newMode) => {
  emit("switch-mode", newMode);
};
const isLogin = computed(() => props.mode === "login");
</script>

<template>
  <UCard
    variant="solid"
    class="rounded-3xl bg-linear-to-t from-[#e1e9b5] to-[#a7a4a4] px-4 pt-3"
  >
    <div class="grid grid-cols-5">
      <div
        class="col-span-2 transition-all duration-500 relative h-full flex flex-col"
      >
        <div
          class="rounded-full border py-1 w-fit px-4 transition-all duration-700"
        >
          {{ isLogin ? "Login" : "Register" }}
        </div>
        <div class="flex flex-1 items-center flex-col">
          <div class="w-full text-center pt-[2rem]">
            <h1 class="text-3xl font-semibold">
              {{ isLogin ? "Welcome Back!" : "Create an account" }}
            </h1>
            <span class="text-sm">{{
              isLogin
                ? "Sign in to continue"
                : "Try it free for 7 days — no credit card needed!"
            }}</span>
          </div>
          <div class="w-full max-w-xs gap-4 flex flex-col pt-3">
            <UFormField
              v-show="!isLogin"
              label="Fullname"
              class="transition-all duration-700 ease-in-out overflow-hidden"
              :class="{
                'opacity-100 scale-y-100': !isLogin,
                'opacity-0 scale-y-0': isLogin,
              }"
              :ui="{ label: 'text-black' }"
            >
              <UInput
                placeholder="Enter your name"
                size="lg"
                variant="outline"
                class="w-full"
              />
            </UFormField>
            <UFormField label="Email" :ui="{ label: 'text-black' }">
              <UInput
                placeholder="Enter your email"
                size="lg"
                variant="outline"
                class="w-full"
              />
            </UFormField>
            <UFormField label="Password" :ui="{ label: 'text-black' }">
              <UInput
                v-model="password"
                :type="show ? 'text' : 'password'"
                :ui="{ trailing: 'pe-1' }"
                placeholder="Enter your password"
                size="lg"
                variant="outline"
                class="w-full"
              />
              <template #trailing>
                <UButton
                  color="neutral"
                  variant="link"
                  size="sm"
                  :icon="show ? 'i-lucide-eye-off' : 'i-lucide-eye'"
                  :aria-label="show ? 'Hide password' : 'Show password'"
                  :aria-pressed="show"
                  aria-controls="password"
                  @click="show = !show"
                />
              </template>
            </UFormField>
            <div class="pt-3 text-center transition-all duration-500">
              <UButton
                class="rounded-full w-full bg-[#f3d982] flex justify-center cursor-pointer"
                size="xl"
                variant="outline"
                color="gray"
                :label="isLogin ? 'Sign In' : 'Create account'"
              />
              <USeparator
                label="OR"
                class="py-1"
                :ui="{ label: 'text-black' }"
              />
              <div class="flex gap-2 justify-center">
                <UButton
                  icon="i-logos-google-icon"
                  variant="outline"
                  color="gray"
                  class="border rounded-full py-2 px-5 cursor-pointer"
                  >Google</UButton
                >
                <UButton
                  icon="i-logos-github-icon"
                  variant="outline"
                  color="gray"
                  class="border rounded-full py-2 px-5 cursor-pointer"
                  >Github</UButton
                >
              </div>
            </div>
          </div>
          <div class="mt-auto w-full flex justify-between pr-5 text-xs">
            <span v-if="!isLogin">
              Already have an account?
              <button
                @click="switchMode('login')"
                class="text-black underline cursor-pointer"
              >
                Sign in
              </button>
            </span>
            <span v-else>
              Don't have an account?
              <button
                @click="switchMode('register')"
                class="text-black underline cursor-pointer"
              >
                Sign up
              </button>
            </span>
            <nuxt-link to="/#" class="underline">Terms & Conditions</nuxt-link>
          </div>
        </div>
      </div>
      <div class="col-span-3">
        <img
          src="/assets/image/meeting-project.png"
          alt="Team meeting"
          class="object-cover object-[100%] w-full h-[32rem] rounded-2xl"
        />
      </div>
    </div>
  </UCard>
</template>
