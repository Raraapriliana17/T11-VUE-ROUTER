<script setup>
import Navbar from "@/components/Navbar.vue";
</script>

<template>
  <div class="min-h-screen bg-background text-foreground flex flex-col transition-colors duration-300">
    <Navbar />

    <main class="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <footer class="border-t border-border bg-card/50">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 py-4 text-center text-xs sm:text-sm text-muted-foreground">
        &copy; {{ new Date().getFullYear() }} Web FILM &mdash; Tugas Vue Router
      </div>
    </footer>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
