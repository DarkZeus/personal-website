<template>
  <div class="flex min-h-screen flex-col bg-ground text-ink">
    <Navbar />

    <main class="flex flex-1 flex-col pt-2 sm:pt-3">
      <slot />
    </main>

    <Footer />
  </div>
</template>
