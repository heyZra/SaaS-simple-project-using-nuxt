<script setup>
definePageMeta({
  pageKey: "auth",
});
const router = useRouter();
const handleSwitch = (mode) => {
  if (mode === "register") router.push("/register");
};
</script>

<template>
  <AuthCard mode="login" @switch-mode="handleSwitch" />
</template>
