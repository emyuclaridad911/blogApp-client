<template>
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-md-5">

        <div class="card shadow-sm">
          <div class="card-body">
            <h3 class="text-center mb-4">Create Account</h3>

            <form @submit.prevent="handleRegister">

              <!-- Username -->
              <div class="mb-3">
                <label class="form-label">Username</label>
                <input type="text" v-model="username" class="form-control" placeholder="Enter username" required />
              </div>

              <!-- Email -->
              <div class="mb-3">
                <label class="form-label">Email</label>
                <input type="email" v-model="email" class="form-control" placeholder="Enter email" required />
              </div>

              <!-- Password -->
              <div class="mb-3">
                <label class="form-label">Password</label>
                <input type="password" v-model="password" class="form-control" placeholder="Enter password" required />
              </div>

              <!-- Submit Button -->
              <button class="btn btn-success w-100" type="submit" :disabled="loading">
                {{ loading ? "Registering..." : "Register" }}
              </button>

            </form>

            <!-- Message -->
            <div v-if="message" class="alert mt-3" :class="messageType">
              {{ message }}
            </div>
          </div>
        </div>

        <!-- Redirect link -->
        <p class="text-center mt-3">
          Already have an account?
          <router-link to="/login">Login here</router-link>
        </p>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useGlobalStore } from "../stores/global";

const username = ref("");
const email = ref("");
const password = ref("");
const message = ref("");
const messageType = ref("alert-info");
const loading = ref(false);

const store = useGlobalStore();
const router = useRouter();

const handleRegister = async () => {
  loading.value = true;
  message.value = "";

  const ok = await store.register(username.value, email.value, password.value);

  if (ok) {
    message.value = "Registration successful! Redirecting...";
    messageType.value = "alert-success";
    setTimeout(() => router.push("/login"), 1200);
  } else {
    message.value = "Registration failed. Email may already be in use.";
    messageType.value = "alert-danger";
  }

  loading.value = false;
};
</script>
