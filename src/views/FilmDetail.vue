<script setup>
import { computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Film,
  Globe,
  Languages,
  Star,
  Tag,
  User,
} from "lucide-vue-next";
import dataFilm from "@/data/film";
import { formatDurasi, getFilmById, getStatusVariant } from "@/utils/film";
import Badge from "@/components/ui/Badge.vue";
import Button from "@/components/ui/Button.vue";
import Card from "@/components/ui/Card.vue";
import PageHeader from "@/components/PageHeader.vue";

const route = useRoute();
const router = useRouter();

const filmId = computed(() => String(route.params.id ?? ""));
const film = computed(() => getFilmById(dataFilm, filmId.value));

const detailItems = computed(() => {
  if (!film.value) return [];

  return [
    { label: "ID Film", value: film.value.id, icon: Film },
    { label: "Genre", value: film.value.genre, icon: Tag },
    { label: "Sutradara", value: film.value.sutradara, icon: User },
    { label: "Tahun Rilis", value: film.value.tahun, icon: Calendar },
    {
      label: "Durasi",
      value: `${formatDurasi(film.value.durasi)} (${film.value.durasi} menit)`,
      icon: Clock,
    },
    { label: "Negara", value: film.value.negara, icon: Globe },
    { label: "Bahasa", value: film.value.bahasa, icon: Languages },
  ];
});
onMounted(()=>{
  console.log(film.value);
})
const goBack = () => {
  router.push({ name: "Daftar Film" });
};
</script>

<template>
  <section class="space-y-6 animate-fade-in">
    <div>
      <Button
        variant="ghost"
        size="sm"
        custom-class="gap-1.5 -ml-2 cursor-pointer"
        @click="goBack"
      >
        <template #icon-left>
          <ArrowLeft class="w-4 h-4" />
        </template>
        Kembali ke Daftar Film
      </Button>
    </div>

    <!-- Detail Ditemukan -->
    <template v-if="film">
      <PageHeader
        :title="film.nama"
        :description="`Detail lengkap informasi film dengan ID ${film.id}`"
      >
        <template #actions>
          <Badge
            :variant="getStatusVariant(film.status)"
            custom-class="text-sm px-3 py-1"
          >
            {{ film.status }}
          </Badge>
        </template>
      </PageHeader>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Ringkasan Rating & Genre -->
        <Card body-class="p-6 flex flex-col justify-between gap-6">
          <div class="flex flex-col items-center text-center space-y-4">
            <div class="h-20 w-20 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
              <Film class="w-10 h-10" />
            </div>

            <div class="space-y-1">
              <p class="text-sm text-muted-foreground">Rating Film</p>
              <div class="inline-flex items-center gap-2 text-3xl font-bold text-foreground">
                <Star class="w-7 h-7 text-amber-500 fill-amber-500" />
                <span>{{ film.rating }}</span>
                <span class="text-base font-normal text-muted-foreground">/ 10</span>
              </div>
            </div>

            <div class="flex flex-wrap justify-center gap-2">
              <Badge variant="outline">{{ film.genre }}</Badge>
              <Badge variant="info">{{ film.tahun }}</Badge>
            </div>
          </div>

          <Button
            variant="outline"
            custom-class="w-full gap-2 cursor-pointer"
            @click="goBack"
          >
            <template #icon-left>
              <ArrowLeft class="w-4 h-4" />
            </template>
            Lihat Film Lainnya
          </Button>
        </Card>

        <!-- Informasi Lengkap -->
        <Card custom-class="lg:col-span-2" header-class="p-6 pb-4 border-b border-border" body-class="p-6">
          <template #header>
            <h2 class="text-lg font-semibold text-foreground">Informasi Film</h2>
          </template>

          <dl class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div
              v-for="item in detailItems"
              :key="item.label"
              class="flex items-start gap-3 p-4 rounded-lg bg-muted/60 border border-border"
            >
              <div class="p-2 rounded-md bg-background border border-border text-primary shrink-0">
                <component :is="item.icon" class="w-4 h-4" />
              </div>
              <div class="min-w-0">
                <dt class="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  {{ item.label }}
                </dt>
                <dd class="text-sm sm:text-base font-semibold text-foreground mt-0.5 break-words">
                  {{ item.value }}
                </dd>
              </div>
            </div>
          </dl>
        </Card>
      </div>
    </template>

    <!-- Film Tidak Ditemukan -->
    <Card v-else body-class="p-10 text-center">
      <div class="max-w-md mx-auto space-y-4">
        <div class="mx-auto h-14 w-14 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center">
          <Film class="w-7 h-7" />
        </div>
        <h2 class="text-xl font-bold text-foreground">Film Tidak Ditemukan</h2>
        <p class="text-sm text-muted-foreground">
          Data film dengan ID <span class="font-mono font-semibold">{{ filmId }}</span>
          tidak tersedia di katalog.
        </p>
        <Button custom-class="gap-2 cursor-pointer" @click="goBack">
          <template #icon-left>
            <ArrowLeft class="w-4 h-4" />
          </template>
          Kembali ke Daftar Film
        </Button>
      </div>
    </Card>
  </section>
</template>
