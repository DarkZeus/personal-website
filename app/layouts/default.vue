<template>
  <div class="min-h-screen flex flex-col bg-ground text-ink">
    <Navbar />

    <main class="flex flex-1 flex-col pt-2 sm:pt-3">
      <slot />
    </main>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import Navbar from '~/components/layout/Navbar.vue'
import Footer from '~/components/layout/Footer.vue'
</script>
