<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-success shadow-sm">
    <div class="container">
      <!-- Brand + User Info -->
      <router-link to="/" class="navbar-brand fw-bold fs-4 d-flex align-items-center">
        MyBlogApp
        <span v-if="isLoggedIn" class="ms-3 text-white small">
          | Hello, {{ username }}<span v-if="isAdmin"> (Admin)</span>
        </span> <!-- hindi ko na alam kung sino naka-login kaya nilagyan ko nito -->
      </router-link>

      <!-- Toggler for mobile -->
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav ms-auto align-items-lg-center">

          <!-- Blogs -->
          <li class="nav-item">
            <router-link :class="['nav-link', isActive('/blog')]" to="/blog">Blogs</router-link>
          </li>

          <!-- My Blogs -->
          <li v-if="isLoggedIn" class="nav-item">
            <router-link :class="['nav-link', isActive('/my-blogs')]" to="/my-blogs">
              My Blogs
            </router-link>
          </li>

          <!-- Add Blog (any logged-in user) -->
          <li v-if="isLoggedIn" class="nav-item">
            <router-link :class="['nav-link', isActive('/blog/create')]" to="/blog/create">
              Add Blog
            </router-link>
          </li>

          <!-- Admin Dashboard (only admin) -->
          <li v-if="isLoggedIn && isAdmin" class="nav-item">
            <router-link :class="['nav-link', isActive('/dashboard')]" to="/dashboard">
              Admin Dashboard
            </router-link>
          </li>

          <!-- Login/Register for guests -->
          <li v-if="!isLoggedIn" class="nav-item">
            <router-link :class="['nav-link', isActive('/login')]" to="/login">Login</router-link>
          </li>
          <li v-if="!isLoggedIn" class="nav-item">
            <router-link :class="['nav-link', isActive('/register')]" to="/register">Register</router-link>
          </li>

          <!-- Logout -->
          <li v-if="isLoggedIn" class="nav-item ms-lg-3">
            <button class="btn btn-outline-light btn-sm" @click="handleLogout">
              Logout
            </button>
          </li>

        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useGlobalStore } from "../stores/global";
import { useRouter, useRoute } from "vue-router";
import { Notyf } from "notyf";
import { computed } from "vue";

const global = useGlobalStore();
const router = useRouter();
const route = useRoute();
const notyf = new Notyf();

const isLoggedIn = computed(() => !!global.token);
const isAdmin = computed(() => global.user?.isAdmin || false);
const username = computed(() => global.user?.username || "");

// Highlight active route
const isActive = (path) => (route.path === path ? "active fw-bold" : "");

// Logout
function handleLogout() {
  global.logout();
  notyf.success("Logged out successfully!");
  router.push("/");
}
</script>

<style scoped>
.navbar-brand {
  letter-spacing: 0.5px;
}

.navbar-brand span {
  font-weight: 400;
  font-size: 0.9rem;
}
</style>
