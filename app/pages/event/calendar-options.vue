<template>
  <MainSpinner
    fullScreen
    :is-loading="isLoading"
    size="53px"
    color="#3498db"
    thickness="6px"
  />
  <div class="space-y-6">
    <MainCard>
      <MainBreadcrumb />
      <section class="space-y-5">
        <header class="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 class="text-2xl font-bold text-slate-900">Event calendar</h1>
            <p class="mt-1 text-sm text-slate-500">Drag an event to another day to reschedule it.</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <div
              class="flex rounded-lg border border-slate-200 p-1"
              role="group"
              aria-label="Calendar view"
            >
              <button
                type="button"
                class="rounded-md px-3 py-1.5 text-sm font-medium"
                :class="viewMode === 'month' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-50'"
                :aria-pressed="viewMode === 'month'"
                @click="viewMode = 'month'"
              >
                Month
              </button>
              <button
                type="button"
                class="rounded-md px-3 py-1.5 text-sm font-medium"
                :class="viewMode === 'year' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-50'"
                :aria-pressed="viewMode === 'year'"
                @click="viewMode = 'year'"
              >
                Year
              </button>
            </div>
            <button
              type="button"
              class="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              @click="changePeriod(-1)"
              :aria-label="viewMode === 'month' ? 'Previous month' : 'Previous year'"
            >
              ‹
            </button>
            <h2 class="min-w-36 text-center font-semibold text-slate-800">{{ periodLabel }}</h2>
            <button
              type="button"
              class="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              @click="changePeriod(1)"
              :aria-label="viewMode === 'month' ? 'Next month' : 'Next year'"
            >
              ›
            </button>
            <button
              type="button"
              class="rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              @click="goToToday"
            >
              Today
            </button>
            <button
              type="button"
              class="rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-700"
              @click="openAddEvent"
            >
              Add event
            </button>
          </div>
        </header>

        <div
          v-if="viewMode === 'month'"
          class="overflow-hidden rounded-xl border border-slate-200"
        >
          <div class="grid grid-cols-7 border-b border-slate-200 bg-slate-50">
            <div
              v-for="weekday in weekdays"
              :key="weekday"
              class="py-2 text-center text-[11px] font-semibold uppercase tracking-wide text-slate-500"
            >
              {{ weekday }}
            </div>
          </div>
          <div class="grid grid-cols-7">
            <div
              v-for="day in calendarDays"
              :key="day.date"
              class="min-h-24 border-b border-r border-slate-100 p-1.5 transition-colors"
              :class="[day.inMonth ? 'bg-white' : 'bg-slate-50/70', dropTarget === day.date ? 'bg-blue-50 ring-2 ring-inset ring-blue-400' : '']"
              @dragover.prevent="dropTarget = day.date"
              @dragleave="dropTarget = null"
              @drop.prevent="moveEvent(day.date)"
            >
              <div class="mb-1 flex justify-end">
                <span
                  class="flex h-6 w-6 items-center justify-center rounded-full text-xs"
                  :class="day.isToday ? 'bg-blue-600 font-bold text-white' : day.inMonth ? 'text-slate-700' : 'text-slate-400'"
                  >{{ day.dayNumber }}</span
                >
              </div>
              <div class="space-y-1">
                <button
                  v-for="item in eventsForDay(day.date)"
                  :key="item.id"
                  type="button"
                  draggable="true"
                  class="relative z-10 block truncate px-2 py-1 text-left text-xs font-medium text-blue-900 cursor-grab active:cursor-grabbing"
                  :class="[item.color, eventSegmentClasses(item, day.date), item.fullDay ? 'w-full' : '']"
                  :style="eventSegmentStyle(item, day.date)"
                  @dragstart="startDrag(item.id)"
                  @dragend="
                    draggedEventId = null;
                    dropTarget = null;
                  "
                  @click.stop="openEvent(item)"
                >
                  <span class="block truncate text-white">{{ item.title }}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div
          v-else
          class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          <section
            v-for="month in yearMonths"
            :key="month.label"
            class="overflow-hidden rounded-lg border border-slate-200"
            :aria-label="month.label"
          >
            <h3 class="border-b border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-800">{{ month.label }}</h3>
            <div class="grid grid-cols-7 border-b border-slate-100">
              <span
                v-for="weekday in weekdays"
                :key="weekday"
                class="py-1 text-center text-[10px] font-medium text-slate-500"
                >{{ weekday[0] }}</span
              >
            </div>
            <div class="grid grid-cols-7 p-1">
              <div
                v-for="day in month.days"
                :key="day.date"
                class="flex aspect-square min-w-0 flex-col items-center justify-center gap-0.5 rounded hover:bg-blue-50"
                @dragover.prevent="dropTarget = day.date"
                @dragleave="dropTarget = null"
                @drop.prevent="moveEvent(day.date)"
              >
                <button
                  type="button"
                  class="flex h-5 w-5 items-center justify-center rounded-full text-[11px] leading-none"
                  :class="day.isToday ? 'bg-blue-600 font-bold text-white' : day.inMonth ? 'text-slate-700' : 'text-slate-300'"
                  :aria-label="`Open ${yearDayLabel(day.date)}`"
                  :title="yearDayLabel(day.date)"
                  @click="selectYearDay(day.date)"
                >
                  {{ day.dayNumber }}
                </button>
                <span
                  v-if="day.inMonth && eventsForDay(day.date).length"
                  class="flex h-3 items-center gap-0.5"
                >
                  <button
                    v-for="item in eventsForDay(day.date).slice(0, 3)"
                    :key="item.id"
                    type="button"
                    class="h-2.5 w-2.5 rounded-full border border-white shadow-sm"
                    :class="item.color"
                    :aria-label="`Edit event: ${item.title}`"
                    :title="item.title"
                    @click.stop="openEvent(item)"
                  ></button>
                </span>
              </div>
            </div>
          </section>
        </div>
        <p
          class="text-xs text-slate-500"
          aria-live="polite"
        >
          {{ statusMessage }}
        </p>
      </section>
    </MainCard>

    <MainModal
      v-model="isModalOpen"
      :title="selectedEvent ? 'Edit event' : 'Add event'"
      size="lg"
    >
      <form
        v-if="!selectedEvent"
        class="space-y-4"
        @submit.prevent="addEvent"
      >
        <EventForm
          v-model="eventForm"
          @form-submit="addEvent"
        />
        <p
          v-if="formError"
          class="text-sm text-red-600"
          role="alert"
        >
          {{ formError }}
        </p>
        <div class="flex justify-end gap-2">
          <!-- <button type="button" class="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50" @click="isModalOpen = false">Cancel</button> -->
          <button
            type="submit"
            :disabled="isLoading"
            class="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
          >
            <MainSpinner
              v-if="isLoading"
              size="16px"
              color="#ffffff"
              thickness="2px"
              :is-loading="isLoading"
            />
            {{ isLoading ? "Adding..." : "Save event" }}
          </button>
        </div>
      </form>
      <div
        v-else
        class="space-y-4"
      >
        <EventForm
          v-model="eventForm"
          @form-submit="saveEventChanges"
        />
        <p
          v-if="formError"
          class="text-sm text-red-600"
          role="alert"
        >
          {{ formError }}
        </p>
        <div class="flex justify-end gap-2 pt-2">
          <!-- <button type="button" class="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50" @click="isModalOpen = false">Cancel</button> -->
          <button
            type="button"
            :disabled="isLoading"
            class="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
            @click="saveEventChanges"
          >
            <MainSpinner
              v-if="isLoading"
              size="16px"
              color="#ffffff"
              thickness="2px"
              :is-loading="isLoading"
            />
            {{ isLoading ? "Saving..." : "Save changes" }}
          </button>
        </div>
      </div>
    </MainModal>
  </div>
</template>

<script>
import { nextTick } from "vue";
import EventForm from "./EventForm.vue";
import { useEvents } from "../../../services/events.js";

export default {
  name: "CalendarOptions",
  components: { EventForm },
  data() {
    const today = new Date();
    return {
      weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      visibleMonth: new Date(today.getFullYear(), today.getMonth(), 1),
      viewMode: "month",
      today,
      draggedEventId: null,
      dropTarget: null,
      isModalOpen: false,
      selectedEvent: null,
      eventForm: {},
      formError: "",
      isLoading: false,
      statusMessage: "Drag and drop events to change their date.",
      events: [],
      eventApi: null,
    };
  },
  computed: {
    periodLabel() {
      return this.viewMode === "month"
        ? this.visibleMonth.toLocaleDateString(undefined, { month: "long", year: "numeric" })
        : String(this.visibleMonth.getFullYear());
    },
    yearMonths() {
      return Array.from({ length: 12 }, (_, month) => {
        const date = new Date(this.visibleMonth.getFullYear(), month, 1);
        return {
          label: date.toLocaleDateString(undefined, { month: "long" }),
          days: this.buildMonthDays(date.getFullYear(), month),
        };
      });
    },
    calendarDays() {
      return this.buildMonthDays(this.visibleMonth.getFullYear(), this.visibleMonth.getMonth(), true);
    },
  },
  created() {
    this.eventApi = useEvents();
  },
  mounted() {
    this.loadEvents();
  },
  methods: {
    async loadEvents() {
      this.isLoading = true;
      try {
        const result = await this.eventApi.getEvents();
        const eventList = Array.isArray(result) ? result : result?.data;
        if (!Array.isArray(eventList)) {
          throw new Error("The events response did not contain an event list.");
        }

        this.events = eventList.map((item) => ({
          ...item,
          startDate: this.toDateKey(new Date(item.startDate ?? item.start_date)),
          endDate: this.toDateKey(new Date(item.endDate ?? item.end_date)),
          fullDay: Boolean(item.fullDay ?? item.is_full_day ?? item.full_day),
          startTime: item.startTime ?? item.start_time ?? "",
          endTime: item.endTime ?? item.end_time ?? "",
          color: item.color || "bg-blue-100",
        }));
      } catch (error) {
        console.error("Failed to load events:", error);
        this.statusMessage = error instanceof Error ? error.message : "Unable to load events.";
      } finally {
        this.isLoading = false;
      }
    },
    refresh() {
      return this.loadEvents();
    },
    buildMonthDays(year, month, sixWeeks = false) {
      const firstDay = new Date(year, month, 1);
      const lastDay = new Date(year, month + 1, 0);
      const start = new Date(year, month, 1 - firstDay.getDay());
      const end = new Date(year, month + 1, 6 - lastDay.getDay());
      const dayCount = sixWeeks ? 42 : Math.round((end - start) / 86400000) + 1;
      return Array.from({ length: dayCount }, (_, index) => {
        const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + index);
        const dateKey = this.toDateKey(date);
        return {
          date: dateKey,
          dayNumber: date.getDate(),
          inMonth: date.getMonth() === month,
          isToday: dateKey === this.toDateKey(this.today),
        };
      });
    },
    toDateKey(date) {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    },
    eventsForDay(date) {
      return this.events.filter((item) => item.startDate <= date && item.endDate >= date);
    },
    eventSegmentClasses(item, date) {
      const startsHere = item.startDate === date;
      const endsHere = item.endDate === date;

      return {
        "rounded-md": startsHere && endsHere,
        "rounded-l-md rounded-r-none": startsHere && !endsHere,
        "rounded-none": !startsHere && !endsHere,
        "rounded-l-none rounded-r-md": !startsHere && endsHere,
      };
    },
    eventSegmentStyle(item, date) {
      const startsHere = item.startDate === date;
      const endsHere = item.endDate === date;

      if (startsHere && endsHere) return {};
      const overlap = startsHere || endsHere ? 10 : 20;
      return {
        width: `calc(100% + ${overlap}px)`,
        marginLeft: startsHere ? undefined : `-${overlap / 2}px`,
        marginRight: endsHere ? undefined : `-${overlap / 2}px`,
      };
    },
    changePeriod(offset) {
      this.visibleMonth = new Date(
        this.visibleMonth.getFullYear(),
        this.visibleMonth.getMonth() + (this.viewMode === "month" ? offset : offset * 12),
        1,
      );
    },
    goToToday() {
      this.visibleMonth = new Date(this.today.getFullYear(), this.today.getMonth(), 1);
    },
    selectYearDay(date) {
      this.visibleMonth = new Date(`${date}T00:00:00`);
      this.visibleMonth.setDate(1);
      this.viewMode = "month";
    },
    yearDayLabel(date) {
      const dateLabel = this.formatEventDate(date);
      const dayEvents = this.eventsForDay(date);
      return dayEvents.length ? `${dateLabel}: ${dayEvents.map((item) => item.title).join(", ")}` : dateLabel;
    },
    openAddEvent() {
      this.selectedEvent = null;
      this.eventForm = {
        title: null,
        startDate: null,
        endDate: null,
        fullDay: null,
        startTime: null,
        endTime: null,
        color: "bg-blue-100",
      };
      this.formError = "";
      this.isModalOpen = true;
    },
    openEvent(item) {
      this.selectedEvent = item;
      this.eventForm = { ...item };
      this.formError = "";
      this.isModalOpen = true;
    },
    async addEvent() {
      console.log("Adding event", this.eventForm);
      if (await this.$swal.confirm("", "Are you sure to add this event?")) {
        this.isLoading = true;
        await this.eventApi.createEvent(this.eventForm)
          .then(async () => {
            await this.refresh();
            this.isModalOpen = false;
            this.isLoading = false;
            nextTick(() => {
              this.$swal.success("Profil berjaya dikemaskini!", "Berjaya");
            });
          })
          .catch((err) => {
            console.error("Failed to create event:", err);
            this.isLoading = false;
          });
      }
    },
    validateEvent(data, title) {
      if (!title || !data.startDate || !data.endDate) {
        this.formError = "Enter an event name and both dates.";
        return false;
      }
      if (data.endDate < data.startDate) {
        this.formError = "End date must be on or after the start date.";
        return false;
      }
      if (!data.fullDay && (!data.startTime || !data.endTime)) {
        this.formError = "Enter both start and end times.";
        return false;
      }
      if (!data.fullDay && data.endDate === data.startDate && data.endTime <= data.startTime) {
        this.formError = "End time must be later than start time.";
        return false;
      }
      this.formError = "";
      return true;
    },
    async saveEventChanges() {
      if (this.isLoading) return;
      const data = this.eventForm;
      const title = data.title?.trim();
      if (!this.selectedEvent || !this.validateEvent(data, title)) return;
      if (!(await this.$swal.confirm("", "Are you sure you want to update this event?"))) return;

      this.isLoading = true;
      try {
        console.log("Updating event:", this.selectedEvent);
        await this.eventApi.updateEvent(this.selectedEvent.id, {
          ...data,
          title,
          fullDay: data.fullDay,
          startTime: data.fullDay ? null : data.startTime,
          endTime: data.fullDay ? null : data.endTime,
        });
        await this.refresh();
        Object.assign(this.selectedEvent, {
          title,
          startDate: data.startDate,
          endDate: data.endDate,
          fullDay: data.fullDay,
          startTime: data.fullDay ? "" : data.startTime,
          endTime: data.fullDay ? "" : data.endTime,
          color: data.color,
        });
        this.statusMessage = `${title} updated.`;
        this.isModalOpen = false;
        await nextTick();
      } catch (error) {
        console.error("Failed to update event:", error);
        this.formError = error instanceof Error ? error.message : "Unable to update event.";
      } finally {
        this.isLoading = false;
      }
    },
    formatEventDate(date) {
      return new Date(`${date}T00:00:00`).toLocaleDateString(undefined, {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    },
    startDrag(id) {
      this.draggedEventId = id;
      this.statusMessage = "Drop the event on a calendar day to reschedule it.";
    },
    async moveEvent(date) {
      const item = this.events.find((event) => event.id === this.draggedEventId);
      if (!item || this.isLoading) return;
      const duration = Math.round((new Date(`${item.endDate}T00:00:00`) - new Date(`${item.startDate}T00:00:00`)) / 86400000);
      const previousStartDate = item.startDate;
      const previousEndDate = item.endDate;
      const endDate = this.toDateKey(new Date(new Date(`${date}T00:00:00`).getTime() + duration * 86400000));

      item.startDate = date;
      item.endDate = endDate;
      this.draggedEventId = null;
      this.dropTarget = null;
      this.isLoading = true;
      console.log("Moving event:", item);
      try {
        await this.eventApi.updateEvent(item.id, {
          ...item,
          startDate: date,
          endDate,
        });
        await this.refresh();
        this.statusMessage = `${item.title} moved to ${new Date(`${date}T00:00:00`).toLocaleDateString()}.`;
      } catch (error) {
        item.startDate = previousStartDate;
        item.endDate = previousEndDate;
        console.error("Failed to update event dates:", error);
        this.statusMessage = error instanceof Error ? error.message : "Unable to reschedule event.";
      } finally {
        this.isLoading = false;
      }
    },
  },
};
</script>
