<!-- layouts/default.vue -->
<template>
  <div class="min-h-screen bg-brand_bg">
    <!-- Auto-imported from components/Sidebar.vue -->
    <Sidebar />
    
    <!-- 
      The lg:pl-72 class pushes the main content to the right 
      on desktop screens to make room for the 72-width sidebar 
    -->
    <main :class="isSidebarOpen ? 'lg:pl-72' : 'lg:pl-0'">
      <div class="px-4 py-10 sm:px-6 lg:px-8 lg:py-6">
        <div v-if="!isSidebarOpen" class="mb-4 hidden lg:block">
          <button
            type="button"
            class="rounded-md bg-brand p-2 text-gray-200 hover:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-brand_muted"
            aria-label="Open sidebar"
            @click="isSidebarOpen = true"
          >
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
        </div>
        <slot />
      </div>
    </main>
  </div>
</template>

<script setup>
const isSidebarOpen = useState("desktop_sidebar_open", () => true);
</script>