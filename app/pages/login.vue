@ -1,159 +0,0 @@
<template>
  <MainSpinner
    fullScreen
    :is-loading="isLoading"
    size="53px"
    color="#8d99ae"
    thickness="6px"
  />

  <div class="flex min-h-screen items-center justify-center bg-brand_bg px-4 py-10">
    <div class="w-full max-w-sm space-y-7 rounded-lg bg-white p-7 shadow-sm ring-1 ring-brand_muted/30 sm:p-9">
      <div class="space-y-1">
        <h1 class="text-2xl font-semibold text-brand">Sign in</h1>
        <p class="text-sm text-slate-500">Enter your account details to continue.</p>
      </div>

      <div
        v-if="errorMessage"
        class="rounded-md border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700"
      >
        {{ errorMessage }}
      </div>

      <form
        @submit.prevent="handleLogin"
        class="space-y-5"
      >
        <div>
          <label
            for="identifier"
            class="block text-sm font-medium text-slate-700"
            >Username or email</label
          >
          <input
            id="identifier"
            v-model="identifier"
            type="text"
            required
            class="mt-1.5 block w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand_muted focus:outline-none focus:ring-2 focus:ring-brand_muted/30"
            placeholder="Username or email"
          />
        </div>

        <div>
          <label
            for="password"
            class="block text-sm font-medium text-slate-700"
            >Password</label
          >
          <div class="relative mt-1">
            <input
              id="password"
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              required
              class="block w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand_muted focus:outline-none focus:ring-2 focus:ring-brand_muted/30"
              placeholder="Password"
            />
            <button
              type="button"
              @click="showPassword = !showPassword"
              class="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-brand focus:outline-none"
              :aria-label="showPassword ? 'Hide password' : 'Show password'"
            >
              <!-- Eye Icon (Show) -->
              <svg
                v-if="!showPassword"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="h-5 w-5"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <!-- Eye Slash Icon (Hide) -->
              <svg
                v-else
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="h-5 w-5"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
                />
              </svg>
            </button>
          </div>
        </div>

        <button
          type="submit"
          :disabled="isLoading"
          class="flex w-full justify-center rounded-md bg-brand px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-brand_muted focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {{ isLoading ? "Checking..." : "Login" }}
        </button>
      </form>
    </div>
  </div>
</template>

<!-- app/pages/login.vue -->
<script setup>

import { ref } from "vue";  
import { useAuth } from "../../services/auth.js";

definePageMeta({
  layout: false,
});

const identifier = ref("");
const password = ref("");
const showPassword = ref(false); 
const isLoading = ref(false);
const errorMessage = ref("");
const { login: authenticate } = useAuth();
const session = useState("auth_session", () => null);

const handleLogin = async () => {
  isLoading.value = true;
  errorMessage.value = "";

  try {
    const loginResponse = await authenticate(
      { 
        identifier: identifier.value, 
        password: password.value 
      }
    );
    session.value = loginResponse;
    localStorage.setItem("auth-session", JSON.stringify(loginResponse));
    await navigateTo("/");
  } catch (error) {
    console.log("error ::", error);
    errorMessage.value = error.data?.statusMessage || error.data?.message || "Authentication failed.";
  } finally {
    isLoading.value = false;
  }
};
</script>
