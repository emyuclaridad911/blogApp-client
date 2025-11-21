<template>
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-md-5">

        <div class="card shadow-sm">
          <div class="card-body">

            <h3 class="text-center mb-4">Login</h3>

            <form @submit.prevent="handleLogin">

              <!-- Email -->
              <div class="mb-3">
                <label class="form-label">Email</label>
                <input
                  type="email"
                  v-model="email"
                  class="form-control"
                  placeholder="Enter email"
                  required
                />
              </div>

              <!-- Password -->
              <div class="mb-3">
                <label class="form-label">Password</label>
                <input
                  type="password"
                  v-model="password"
                  class="form-control"
                  placeholder="Enter password"
                  required
                />
              </div>

              <!-- Login Button -->
              <button class="btn btn-success w-100" type="submit" :disabled="loading">
                {{ loading ? "Logging in..." : "Login" }}
              </button>

            </form>

            <!-- Message -->
            <div v-if="message" class="alert mt-3" :class="alertType">
              {{ message }}
            </div>

          </div>
        </div>

        <!-- Redirect link -->
        <p class="text-center mt-3">
          Don't have an account?
          <router-link to="/register">Register here</router-link>
        </p>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useGlobalStore } from "../stores/global";

const email = ref("");
const password = ref("");
const message = ref("");
const alertType = ref("alert-danger");
const loading = ref(false);

const store = useGlobalStore();
const router = useRouter();

const handleLogin = async () => {
  loading.value = true;
  message.value = "";
  
  const ok = await store.login(email.value, password.value);

  if (ok) {
    message.value = "Login successful! Redirecting...";
    alertType.value = "alert-success";
    setTimeout(() => router.push("/"), 800);
  } else {
    message.value = "Invalid email or password.";
    alertType.value = "alert-danger";
  }

  loading.value = false;
};
</script>
