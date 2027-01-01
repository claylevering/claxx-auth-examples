<script setup lang="ts">
useSeoMeta({ title: 'Sign in' })
const { login, loggedIn } = useAuth()
const route = useRoute()
</script>

<template>
  <section class="py-20 sm:py-28">
    <p class="mb-5 flex items-center gap-2 font-mono text-sm text-primary">
      <UIcon name="i-lucide-lock-keyhole" /> Members only
    </p>
    <h1 class="max-w-lg text-5xl font-semibold tracking-tight sm:text-6xl">What’s ready to ship?</h1>
    <p class="my-6 max-w-md text-lg leading-relaxed text-muted">
      Open your release queue to see which builds are waiting for review.
    </p>
    <UAlert v-if="route.query.access === 'denied'" title="This account isn’t a member."
      description="Use the verified address configured for this example." color="warning" class="mb-6" />
    <UButton v-if="loggedIn" to="/desk" size="xl">Open release desk</UButton>
    <UButton v-else size="xl" trailing-icon="i-lucide-arrow-up-right" @click="login('/desk')">Sign in with Claxx Auth</UButton>
  </section>
</template>
