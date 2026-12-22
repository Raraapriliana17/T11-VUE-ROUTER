<script setup>
import { computed } from "vue";
import { useRouter } from "vue-router";
import { ArrowRight, Film, Hash, User } from "lucide-vue-next";
import dataFilm from "@/data/film";
import Badge from "@/components/ui/Badge.vue";
import Button from "@/components/ui/Button.vue";
import Card from "@/components/ui/Card.vue";
import PageHeader from "@/components/PageHeader.vue";
import StatCard from "@/components/StatCard.vue";

const router = useRouter();

const totalFilm = computed(() => dataFilm.length);

const profileItems = [
  { label: "Nama", value: "Rara Apriliana", icon: User },
  { label: "NIM", value: "F1D020086", icon: Hash },
];
</script>

<template>
  <section class="space-y-6 animate-fade-in">
    <PageHeader
      title="Tentang"
      description="Informasi pembuat aplikasi dan jumlah data film pada katalog."
    />

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <!-- Identitas Mahasiswa -->
      <Card custom-class="md:col-span-2" header-class="p-6 pb-4 border-b border-border" body-class="p-6 space-y-5">
        <template #header>
          <div class="flex items-center justify-between gap-2">
            <h2 class="text-lg font-semibold text-foreground">Identitas Mahasiswa</h2>
            <Badge variant="default">Tugas Vue Router</Badge>
          </div>
        </template>

        <dl class="space-y-4">
          <div
            v-for="item in profileItems"
            :key="item.label"
            class="flex items-center gap-4 p-4 rounded-lg bg-muted/60 border border-border"
          >
            <div class="p-2.5 rounded-lg bg-primary/10 text-primary shrink-0">
              <component :is="item.icon" class="w-5 h-5" />
            </div>
            <div>
              <dt class="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                {{ item.label }}
              </dt>
              <dd class="text-base sm:text-lg font-semibold text-foreground mt-0.5">
                {{ item.value }}
              </dd>
            </div>
          </div>
        </dl>

        <template #footer>
          <Button
            variant="outline"
            custom-class="gap-2 cursor-pointer"
            @click="router.push({ name: 'Daftar Film' })"
          >
            Lihat Daftar Film
            <ArrowRight class="w-4 h-4" />
          </Button>
        </template>
      </Card>

      <!-- Jumlah Data Film -->
      <div class="space-y-4">
        <StatCard
          label="Jumlah Data Film"
          :value="totalFilm"
          description="Total item (length array) pada data/film.js"
        >
          <template #icon>
            <Film class="w-5 h-5" />
          </template>
        </StatCard>

        <Card body-class="p-5 space-y-2">
          <p class="text-sm font-semibold text-foreground">Sumber Data</p>
          <p class="text-sm text-muted-foreground leading-relaxed">
            Saat ini terdapat <span class="font-semibold text-foreground">{{ totalFilm }}</span>
            film yang tersimpan di dalam array <code class="px-1.5 py-0.5 rounded bg-secondary text-xs font-mono">data/film.js</code>.
          </p>
        </Card>
      </div>
    </div>
  </section>
</template>
