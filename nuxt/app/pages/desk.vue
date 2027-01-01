<script setup lang="ts">
definePageMeta({ middleware: 'auth' })
useSeoMeta({ title: 'Release queue' })
const { data, error } = await useFetch('/api/releases')
</script>

<template>
  <section class="py-16">
    <h1 class="text-4xl font-semibold tracking-tight">Release queue</h1>
    <UAlert v-if="error" class="mt-6" color="warning" title="The release desk is unavailable."
      description="Check your membership and sign in again." />
    <template v-else-if="data">
      <p class="mt-3 text-muted">Signed in as a {{ data.role }}. These builds are sample data.</p>
      <ul class="mt-8 divide-y divide-default">
        <li v-for="build in data.releases" :key="build.id"
          class="flex flex-wrap items-center justify-between gap-3 py-5">
          <div>
            <h2 class="font-medium">{{ build.name }}</h2>
            <p class="mt-1 font-mono text-sm text-muted">{{ build.id }}</p>
          </div>
          <UBadge :color="build.stage === 'Approved' ? 'success' : 'neutral'" variant="subtle">{{ build.stage }}</UBadge>
        </li>
      </ul>
    </template>
  </section>
</template>
