<script setup>
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import { RotateCcw, Search } from "lucide-vue-next";
import dataFilm from "@/data/film";
import { getUniqueGenres } from "@/utils/film";
import Badge from "@/components/ui/Badge.vue";
import Button from "@/components/ui/Button.vue";
import Card from "@/components/ui/Card.vue";
import Input from "@/components/ui/Input.vue";
import Select from "@/components/ui/Select.vue";
import FilmTable from "@/components/FilmTable.vue";
import PageHeader from "@/components/PageHeader.vue";

const router = useRouter();

const searchQuery = ref("");
const selectedGenre = ref("");

const genreOptions = computed(() => [
  { label: "Semua Genre", value: "" },
  ...getUniqueGenres(dataFilm).map((genre) => ({
    label: genre,
    value: genre,
  })),
]);

const filteredFilms = computed(() => {
  const keyword = searchQuery.value.trim().toLowerCase();

  return dataFilm.filter((film) => {
    const matchGenre =
      !selectedGenre.value || film.genre === selectedGenre.value;
    const matchSearch =
      !keyword ||
      film.nama.toLowerCase().includes(keyword) ||
      film.sutradara.toLowerCase().includes(keyword) ||
      film.id.toLowerCase().includes(keyword);

    return matchGenre && matchSearch;
  });
});

const hasActiveFilter = computed(
  () => searchQuery.value.trim() !== "" || selectedGenre.value !== ""
);

const resetFilter = () => {
  searchQuery.value = "";
  selectedGenre.value = "";
};

const goToDetail = (id) => {
  router.push({ name: "Detail Film", params: { id } });
};
</script>

<template>
  <section class="space-y-6 animate-fade-in">
    <PageHeader
      title="Daftar Film"
      description="Jelajahi seluruh koleksi film dan klik tombol Detail untuk informasi lengkap."
    >
      <template #actions>
        <Badge variant="default" custom-class="text-sm px-3 py-1">
          {{ filteredFilms.length }} / {{ dataFilm.length }} Film
        </Badge>
      </template>
    </PageHeader>

    <!-- Search & Filter -->
    <Card body-class="p-4 sm:p-5">
      <div class="flex flex-col md:flex-row gap-3 md:items-end">
        <div class="flex-1">
          <Input
            id="search-film"
            v-model="searchQuery"
            label="Cari Film"
            placeholder="Cari judul, sutradara, atau ID film..."
          >
            <template #icon-left>
              <Search
                class="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              />
            </template>
          </Input>
        </div>

        <div class="w-full md:w-52">
          <Select
            id="filter-genre"
            v-model="selectedGenre"
            label="Filter Genre"
            :options="genreOptions"
          />
        </div>

        <Button
          v-if="hasActiveFilter"
          variant="secondary"
          custom-class="gap-1.5 cursor-pointer shrink-0"
          @click="resetFilter"
        >
          <template #icon-left>
            <RotateCcw class="w-4 h-4" />
          </template>
          Reset
        </Button>
      </div>
    </Card>

    <!-- Tabel Film -->
    <FilmTable :films="filteredFilms" @detail="goToDetail" />
  </section>
</template>
