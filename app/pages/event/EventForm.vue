<template>
  <DynamicForm
    v-model="eventData"
    :schema="schema"
    :view-mode="viewMode"
    @form-submit="$emit('form-submit')"
  />
</template>

<script setup>
import { computed } from "vue";

const eventData = defineModel({ type: Object, required: true });
defineProps({
  viewMode: { type: String, default: "" },
});
defineEmits(["form-submit"]);

const schema = computed(() => {
  const fields = [
    { name: "title", label: "Event name", type: "text" },
    { name: "fullDay", label: "Full day", type: "checkbox" },

    { name: "startDate", label: "Start date", type: "date" },
    { name: "endDate", label: "End date", type: "date" },
    {
      name: "color",
      label: "Event color",
      type: "select",
      options: [
        { value: "bg-blue-500", label: "Blue" },
        { value: "bg-emerald-500", label: "Green" },
        { value: "bg-amber-500", label: "Amber" },
        { value: "bg-violet-500", label: "Violet" },
        { value: "bg-teal-500", label: "Teal" },
        { value: "bg-rose-500", label: "Holiday Gazette" },
      ],
    },
  ];

  if (!eventData.value.fullDay) {
    fields.push({ name: "startTime", label: "Start time", type: "time" }, { name: "endTime", label: "End time", type: "time" });
  }

  return {
    title: "",
    fieldSets: [
      {
        legend: "Event details",
        colGroups: [{ colwidth: 12, fields }],
      },
    ],
  };
});
</script>
