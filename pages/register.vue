<script setup>
definePageMeta({ pageKey: "auth" });
const router = useRouter();
const handleSwitch = (mode) => {
  if (mode === "login") router.push("/login");
};
</script>

<template>
  <AuthCard mode="register" @switch-mode="handleSwitch" />
</template>
