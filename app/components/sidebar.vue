<template>
  <div>
    <MainSpinner
      fullScreen
      :is-loading="isLoading"
      size="53px"
      color="#3498db"
      thickness="6px"
    />
    <!-- Mobile toggle button -->
    <div class="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-zinc-700 bg-zinc-900 px-4 text-gray-200 shadow-sm sm:gap-x-6 sm:px-6 lg:hidden">
      <button
        type="button"
        class="-m-2.5 rounded-md p-2.5 text-gray-200 hover:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-gray-400"
        @click="isOpen = true"
      >
        <span class="sr-only">Open sidebar</span>
        <svg
          class="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="1.5"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
          />
        </svg>
      </button>
      <div class="flex-1 text-sm font-semibold leading-6 text-gray-200">Dashboard</div>
    </div>

    <!-- Mobile Sidebar overlay -->
    <div
      v-show="isOpen"
      class="relative z-50 lg:hidden"
    >
      <!-- Backdrop -->
      <transition
        enter-active-class="transition-opacity ease-linear duration-300"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition-opacity ease-linear duration-300"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-show="isOpen"
          class="fixed inset-0 bg-gray-900/80"
          @click="isOpen = false"
        ></div>
      </transition>

      <transition
        enter-active-class="transition ease-in-out duration-300 transform"
        enter-from-class="-translate-x-full"
        enter-to-class="translate-x-0"
        leave-active-class="transition ease-in-out duration-300 transform"
        leave-from-class="translate-x-0"
        leave-to-class="-translate-x-full"
      >
        <div
          v-show="isOpen"
          class="fixed inset-y-0 left-0 flex w-full max-w-xs flex-col bg-zinc-900 px-6 pb-4 pt-5"
        >
          <div class="flex items-center justify-between mb-6">
            <NuxtLink
              to="/"
              class="flex items-center"
            >
              <!-- <img class="h-8 w-auto" src="https://tailwindui.com/img/logos/mark.svg?color=indigo&shade=600" alt="Your Company" /> -->
            </NuxtLink>
            <button
              type="button"
              class="-m-2.5 rounded-md p-2.5 text-gray-200 hover:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-gray-400"
              @click="isOpen = false"
            >
              <span class="sr-only">Close sidebar</span>
              <svg
                class="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
          <!-- Mobile Nav -->
          <nav class="flex flex-1 flex-col">
            <ul
              role="list"
              class="flex flex-1 flex-col gap-y-7"
            >
              <li>
                <ul
                  role="list"
                  class="-mx-2 space-y-1"
                >
                  <li
                    v-for="item in navigation"
                    :key="item.name"
                  >
                    <NuxtLink
                      :to="item.href"
                      class="group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold"
                      :class="[route.path === item.href ? 'bg-gray-50 text-zinc-900' : 'text-gray-200 hover:text-zinc-900 hover:bg-gray-50']"
                      @click="isOpen = false"
                    >
                      <!-- You can bind actual SVG paths here or use a library like nuxt-icon -->
                      <!-- <span class="h-6 w-6 shrink-0 flex items-center justify-center rounded-lg border border-gray-200 bg-white text-[0.625rem] font-medium text-gray-400 group-hover:border-indigo-600 group-hover:text-zinc-900" :class="{ 'border-indigo-600 text-zinc-900': route.path === item.href }">
                        {{ item.name.charAt(0) }}
                      </span> -->
                      {{ item.name }}
                    </NuxtLink>
                  </li>
                </ul>
              </li>
            </ul>
          </nav>
          <div class="mt-6 border-t border-zinc-700 pt-4">
            <NuxtLink
              to="/profile"
              class="block rounded-md px-2 py-2 text-sm font-semibold text-gray-200 hover:bg-zinc-700"
              @click="isOpen = false"
            >
              Profile
            </NuxtLink>
            <button
              type="button"
              class="mt-1 block w-full rounded-md px-2 py-2 text-left text-sm font-semibold text-gray-200 hover:bg-zinc-700"
              @click="logout"
            >
              Logout
            </button>
          </div>
        </div>
      </transition>
    </div>

    <!-- Desktop Sidebar -->
    <div v-show="isDesktopOpen" class="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col">
      <div class="flex grow flex-col gap-y-5 overflow-y-auto border-r border-gray-200 bg-zinc-900 px-6 pb-4">
        <div class="relative flex h-16 shrink-0 items-center">
          <span class="text-gray-200 max-w-[250px] truncate inline-block align-bottom">Welcome</span>
          <button
            type="button"
            class="absolute right-0 top-4 rounded-md p-2 text-gray-200 hover:bg-zinc-700"
            aria-label="Close sidebar"
            @click="isDesktopOpen = false"
          >
            <span class="sr-only">Close sidebar</span>
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
          <!-- <img class="h-8 w-auto" src="https://tailwindui.com/img/logos/mark.svg?color=indigo&shade=600" alt="Your Company" /> -->
        </div>
        <nav class="flex flex-1 flex-col">
          <ul
            role="list"
            class="flex flex-1 flex-col gap-y-7"
          >
            <li>
              <ul
                role="list"
                class="-mx-2 space-y-1"
              >
                <li
                  v-for="item in navigation"
                  :key="item.name"
                >
                  <NuxtLink
                    :to="item.href"
                    class="group flex gap-x-3 rounded-md p-2 text-sm leading-6 font-semibold transition-colors"
                    :class="[route.path === item.href ? 'bg-gray-50 text-zinc-900' : 'text-gray-200 hover:text-zinc-900 hover:bg-gray-50']"
                  >
                    <!-- <span class="h-6 w-6 shrink-0 flex items-center justify-center rounded-lg border border-gray-200 bg-white text-[0.625rem] font-medium text-gray-400 group-hover:border-indigo-600 group-hover:text-zinc-900 transition-colors" :class="{ 'border-indigo-600 text-zinc-900': route.path === item.href }">
                      {{ item.name.charAt(0) }}
                    </span> -->
                    {{ item.name }}
                  </NuxtLink>
                </li>
              </ul>
            </li>

            <!-- Bottom Profile Section -->
            <li class="mt-auto relative">
              <!-- Dropdown Menu -->
              <transition
                enter-active-class="transition ease-out duration-100"
                enter-from-class="transform opacity-0 scale-95"
                enter-to-class="transform opacity-100 scale-100"
                leave-active-class="transition ease-in duration-75"
                leave-from-class="transform opacity-100 scale-100"
                leave-to-class="transform opacity-0 scale-95"
              >
                <div
                  v-show="isProfileOpen"
                  class="absolute bottom-full left-0 z-10 w-full mb-2"
                >
                  <div class="rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 overflow-hidden">
                    <NuxtLink
                      to="/profile"
                      class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-zinc-900 transition-colors"
                      @click="isProfileOpen = false"
                    >
                      Profile
                    </NuxtLink>
                    <button
                      type="button"
                      class="block w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 hover:text-zinc-900 transition-colors"
                      @click="logout"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              </transition>

              <!-- Profile Toggle Button (Now styled like the dropdown) -->
              <button
                @click="isProfileOpen = !isProfileOpen"
                class="group flex w-full items-center gap-x-4 px-4 py-3 text-sm font-semibold leading-6 text-indigo-500 bg-zinc-900 rounded-md shadow-sm ring-1 ring-black ring-opacity-5 hover:bg-gray-50 focus:outline-none transition-colors"
              >
                <!-- <span class="flex h-8 w-8 items-center justify-center rounded-full bg-blue-400 text-white font-bold text-xs"> US </span> -->
                <span class="sr-only">Your profile</span>
                <span
                  aria-hidden="true"
                  class="text-gray-200 font-bold tracking-wide group-hover:text-zinc-900 transition-colors"
                  >Profile</span
                >
                <!-- Chevron Icon to indicate dropdown -->
                <svg
                  class="ml-auto h-4 w-4 text-gray-400 transition-transform duration-200"
                  :class="{ 'rotate-180': isProfileOpen }"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fill-rule="evenodd"
                    d="M14.77 12.79a.75.75 0 01-1.06-.02L10 8.832 6.29 12.77a.75.75 0 11-1.08-1.04l4.25-4.5a.75.75 0 011.08 0l4.25 4.5a.75.75 0 01-.02 1.06z"
                    clip-rule="evenodd"
                  />
                </svg>
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
import { useRoute } from "vue-router";
const session = useState("auth_session", () => null);
const route = useRoute();
const isOpen = ref(false);
const isDesktopOpen = useState("desktop_sidebar_open", () => true);
const isLoading = ref(false);



const userRole = computed(() => {
  const role = session.value?.user?.role ?? session.value?.role;
  return typeof role === "string" ? role.trim().toLowerCase() : "";
});

const navigationItems = [
  { name: "Dashboard", href: "/", roles: ["admin", "staff"] },
  { name: "Attendance", href: "/attendance", roles: ["admin", "staff"] },
  { name: "Event Calendar", href: "/event/calendar", roles: ["admin", "staff"] },
  { name: "SAMPLE", href: "/misc/sample2", roles: ["admin"] },
  { name: "Users", href: "/users/user", roles: ["admin"] }, 
  // { name: "Reports", href: "/reports" },
];

const navigation = computed(() =>
  navigationItems.filter(item => !item.roles || item.roles.includes(userRole.value))
);

// Add this under your existing refs
const isProfileOpen = ref(false);

import { useAuth } from "../../services/auth.js";
const { logout: performLogout } = useAuth();

const logout = async () => {
  isLoading.value = true;
  try {
    await performLogout();
    isLoading.value = false;
    session.value = null;
    localStorage.removeItem("auth-session");
    isProfileOpen.value = false;
    await navigateTo("/login");
  } catch (error) {
    isLoading.value = false;
    console.error("Logout failed:", error);
  }
};
</script>
