<script setup>
import { Eye, Star } from "lucide-vue-next";
import Badge from "@/components/ui/Badge.vue";
import Button from "@/components/ui/Button.vue";
import Card from "@/components/ui/Card.vue";
import { formatDurasi, getStatusVariant } from "@/utils/film";

defineProps({
  films: {
    type: Array,
    required: true,
  },
});

const emit = defineEmits(["detail"]);
</script>

<template>
  <Card body-class="p-0">
    <div class="overflow-x-auto">
      <table class="w-full text-sm text-left min-w-[760px]">
        <thead class="bg-muted text-muted-foreground border-b border-border">
          <tr>
            <th scope="col" class="px-4 py-3 font-semibold whitespace-nowrap">ID</th>
            <th scope="col" class="px-4 py-3 font-semibold">Judul Film</th>
            <th scope="col" class="px-4 py-3 font-semibold whitespace-nowrap">Genre</th>
            <th scope="col" class="px-4 py-3 font-semibold hidden lg:table-cell">Sutradara</th>
            <th scope="col" class="px-4 py-3 font-semibold whitespace-nowrap">Tahun</th>
            <th scope="col" class="px-4 py-3 font-semibold whitespace-nowrap">Durasi</th>
            <th scope="col" class="px-4 py-3 font-semibold whitespace-nowrap">Rating</th>
            <th scope="col" class="px-4 py-3 font-semibold whitespace-nowrap">Status</th>
            <th scope="col" class="px-4 py-3 font-semibold text-right whitespace-nowrap">Aksi</th>
          </tr>
        </thead>

        <tbody class="divide-y divide-border">
          <tr
            v-for="film in films"
            :key="film.id"
            class="hover:bg-muted/60 transition-colors"
          >
            <td class="px-4 py-3 font-mono text-xs text-muted-foreground whitespace-nowrap">
              {{ film.id }}
            </td>
            <td class="px-4 py-3 font-medium text-foreground">
              {{ film.nama }}
            </td>
            <td class="px-4 py-3 whitespace-nowrap">
              <Badge variant="outline">{{ film.genre }}</Badge>
            </td>
            <td class="px-4 py-3 text-muted-foreground hidden lg:table-cell">
              {{ film.sutradara }}
            </td>
            <td class="px-4 py-3 text-muted-foreground whitespace-nowrap">
              {{ film.tahun }}
            </td>
            <td class="px-4 py-3 text-muted-foreground whitespace-nowrap">
              {{ formatDurasi(film.durasi) }}
            </td>
            <td class="px-4 py-3 whitespace-nowrap">
              <span class="inline-flex items-center gap-1 font-medium text-foreground">
                <Star class="w-4 h-4 text-amber-500 fill-amber-500" />
                {{ film.rating }}
              </span>
            </td>
            <td class="px-4 py-3 whitespace-nowrap">
              <Badge :variant="getStatusVariant(film.status)">
                {{ film.status }}
              </Badge>
            </td>
            <td class="px-4 py-3 text-right whitespace-nowrap">
              <Button
                variant="outline"
                size="sm"
                custom-class="gap-1.5 cursor-pointer"
                @click="emit('detail', film.id)"
              >
                <template #icon-left>
                  <Eye class="w-4 h-4" />
                </template>
                Detail
              </Button>
            </td>
          </tr>

          <tr v-if="films.length === 0">
            <td colspan="9" class="px-4 py-12 text-center text-muted-foreground">
              Tidak ada film yang cocok dengan pencarian atau filter Anda.
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </Card>
</template>
