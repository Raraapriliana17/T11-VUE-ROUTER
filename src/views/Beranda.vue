<script setup>
import { computed } from "vue";
import { useRouter } from "vue-router";
import { ArrowRight, CheckCircle2, Film, Layers } from "lucide-vue-next";
import dataFilm from "@/data/film";
import { getUniqueGenres } from "@/utils/film";
import Badge from "@/components/ui/Badge.vue";
import Button from "@/components/ui/Button.vue";
import Card from "@/components/ui/Card.vue";
import StatCard from "@/components/StatCard.vue";

const router = useRouter();

const totalFilm = computed(() => dataFilm.length);
const totalTersedia = computed(
  () => dataFilm.filter((film) => film.status === "Tersedia").length
);
const totalGenre = computed(() => getUniqueGenres(dataFilm).length);
</script>

<template>
  <section class="space-y-8 animate-fade-in">
    <!-- Hero / Kata Sambutan -->
    <Card custom-class="border-primary/20" body-class="p-6 sm:p-10 lg:p-12">
      <div class="max-w-2xl space-y-5">
        <Badge variant="default">Katalog Film Digital</Badge>

        <h1 class="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-tight">
          Selamat Datang di <span class="text-primary">Web FILM</span>
        </h1>

        <p class="text-base sm:text-lg text-muted-foreground leading-relaxed">
          Halo! Temukan koleksi film pilihan lengkap dengan informasi genre,
          sutradara, rating, dan status ketersediaan dalam satu tempat yang rapi
          dan mudah dijelajahi.
        </p>

        <div class="flex flex-col sm:flex-row gap-3 pt-2">
          <Button
            size="lg"
            custom-class="gap-2 cursor-pointer"
            @click="router.push({ name: 'Daftar Film' })"
          >
            Lihat Daftar Film
            <ArrowRight class="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            custom-class="cursor-pointer"
            @click="router.push({ name: 'Tentang' })"
          >
            Tentang Saya
          </Button>
        </div>
      </div>
    </Card>

    <!-- Ringkasan Data -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
      <StatCard
        label="Total Koleksi Film"
        :value="totalFilm"
        description="Seluruh data di katalog"
      >
        <template #icon>
          <Film class="w-5 h-5" />
        </template>
      </StatCard>

      <StatCard
        label="Film Tersedia"
        :value="totalTersedia"
        description="Siap untuk ditonton"
      >
        <template #icon>
          <CheckCircle2 class="w-5 h-5" />
        </template>
      </StatCard>

      <StatCard
        label="Kategori Genre"
        :value="totalGenre"
        description="Beragam pilihan genre"
      >
        <template #icon>
          <Layers class="w-5 h-5" />
        </template>
      </StatCard>
    </div>
  </section>
</template>
