<script setup lang="ts">
const { loggedIn, logout } = useAuth()
useHead({ titleTemplate: '%s · Release desk', htmlAttrs: { lang: 'en' } })
</script>

<template>
  <UApp>
    <UMain class="mx-auto max-w-3xl px-5 sm:px-10">
      <header class="flex h-20 items-center justify-between border-b border-default">
        <NuxtLink to="/" class="flex items-center gap-2 font-semibold">
          <UIcon name="i-lucide-layers" class="size-5 text-primary" /> Release desk
        </NuxtLink>
        <UButton v-if="loggedIn" color="neutral" variant="outline" @click="logout()">Sign out</UButton>
        <UBadge v-else variant="subtle" color="neutral">Nuxt 4</UBadge>
      </header>
      <NuxtPage />
      <footer class="flex flex-wrap items-center gap-5 border-t border-default py-6 text-sm">
        <NuxtLink to="https://auth.claxx.gg/docs/integrations/nuxt" external class="text-primary hover:underline">Nuxt configuration</NuxtLink>
        <NuxtLink to="https://auth.claxx.gg/" external class="text-muted hover:underline">Claxx Auth</NuxtLink>
      </footer>
    </UMain>
  </UApp>
</template>
