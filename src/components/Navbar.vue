<script setup>
import { ref, watch } from "vue";
import { useRoute } from "vue-router";
import { useThemeStore } from "@/stores/theme";
import { Film, Menu, Moon, Sun, X } from "lucide-vue-next";

const route = useRoute();
const themeStore = useThemeStore();
const isMenuOpen = ref(false);

const navItems = [
  { label: "Beranda", to: "/" },
  { label: "Daftar Film", to: "/film" },
  { label: "Tentang", to: "/tentang" },
];

const isActive = (path) => {
  if (path === "/") return route.path === "/";
  return route.path === path || route.path.startsWith(`${path}/`);
};

const closeMenu = () => {
  isMenuOpen.value = false;
};

watch(
  () => route.fullPath,
  () => {
    closeMenu();
  }
);
</script>

<template>
  <header class="sticky top-0 z-40 bg-card/95 backdrop-blur border-b border-border">
    <div class="max-w-6xl mx-auto h-16 px-4 sm:px-6 flex items-center justify-between gap-4">
      <!-- Brand -->
      <router-link
        to="/"
        class="flex items-center gap-2 font-bold text-lg text-foreground hover:text-primary transition-colors"
      >
        <span class="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Film class="w-5 h-5" />
        </span>
        <span>Web FILM</span>
      </router-link>

      <!-- Desktop Navigation -->
      <nav class="hidden md:flex items-center gap-1" aria-label="Navigasi utama">
        <router-link
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="px-4 py-2 rounded-md text-sm font-medium transition-colors"
          :class="
            isActive(item.to)
              ? 'bg-primary/10 text-primary'
              : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
          "
        >
          {{ item.label }}
        </router-link>
      </nav>

      <!-- Actions -->
      <div class="flex items-center gap-2">
        <button
          type="button"
          @click="themeStore.toggleDark()"
          class="p-2 rounded-full hover:bg-secondary transition-colors cursor-pointer"
          :aria-label="themeStore.isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'"
        >
          <Moon v-if="!themeStore.isDark" class="w-5 h-5 text-foreground" />
          <Sun v-else class="w-5 h-5 text-yellow-400" />
        </button>

        <button
          type="button"
          @click="isMenuOpen = !isMenuOpen"
          class="md:hidden p-2 rounded-lg hover:bg-secondary text-foreground transition-colors cursor-pointer"
          :aria-expanded="isMenuOpen"
          aria-label="Toggle menu navigasi"
        >
          <X v-if="isMenuOpen" class="w-5 h-5" />
          <Menu v-else class="w-5 h-5" />
        </button>
      </div>
    </div>

    <!-- Mobile Navigation -->
    <transition name="slide">
      <nav
        v-if="isMenuOpen"
        class="md:hidden border-t border-border bg-card px-4 py-3 space-y-1"
        aria-label="Navigasi mobile"
      >
        <router-link
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          @click="closeMenu"
          class="block px-3 py-2.5 rounded-md text-sm font-medium transition-colors"
          :class="
            isActive(item.to)
              ? 'bg-primary/10 text-primary'
              : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
          "
        >
          {{ item.label }}
        </router-link>
      </nav>
    </transition>
  </header>
</template>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}

.slide-enter-from,
.slide-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
