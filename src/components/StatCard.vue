<script setup>
import Card from "@/components/ui/Card.vue";

defineProps({
  label: {
    type: String,
    required: true,
  },
  value: {
    type: [String, Number],
    required: true,
  },
  description: {
    type: String,
    default: "",
  },
});
</script>

<template>
  <Card body-class="p-5">
    <div class="flex items-start justify-between gap-4">
      <div class="space-y-1">
        <p class="text-sm font-medium text-muted-foreground">{{ label }}</p>
        <p class="text-2xl sm:text-3xl font-bold text-foreground">{{ value }}</p>
        <p v-if="description" class="text-xs text-muted-foreground">
          {{ description }}
        </p>
      </div>
      <div
        v-if="$slots.icon"
        class="p-2.5 rounded-lg bg-primary/10 text-primary shrink-0"
      >
        <slot name="icon" />
      </div>
    </div>
  </Card>
</template>
