<template>
  <div class="home-page">

    <!-- WELCOME SECTION -->
    <div class="text-center mt-5">
      <h1 class="fw-bold">Welcome to MyBlogApp!</h1>
      <p class="text-muted">
        - Your No.1 Blogspot for Creating and Showcasing Your Ideas -
      </p>
    </div>

    <!-- GUEST VIEW -->
    <div v-if="!store.token" class="guest-section mt-4 text-center">

      <h4 class="fw-semibold">Start Your Blogging Journey Today</h4>
      <p class="text-muted mb-3">
        Create an account to write blogs, share your thoughts, and join the community.
      </p>

      <router-link to="/login" class="btn btn-success me-2">
        Login
      </router-link>
      <router-link to="/register" class="btn btn-outline-success">
        Register
      </router-link>

      <hr class="my-5" />
    </div>

    <!-- LOGGED-IN VIEW -->
    <div v-else class="logged-section mt-4">

      <div class="card shadow-sm mb-4">
        <div class="card-body text-center">

          <h4 class="fw-bold">
            Welcome back, {{ store.user.username }} 👋
          </h4>

          <p class="text-muted">
            What would you like to do today?
          </p>

          <div class="d-flex justify-content-center gap-2 flex-wrap mt-3">
            <router-link to="/blog/create" class="btn btn-success">
              ➕ Create Blog
            </router-link>

            <router-link to="/my-blogs" class="btn btn-outline-primary">
              📚 My Blogs
            </router-link>

            <router-link to="/blog" class="btn btn-outline-secondary">
              📰 View All Blogs
            </router-link>
          </div>

        </div>
      </div>
    </div>

    <!-- BLOG LIST ALWAYS VISIBLE -->
    <BlogList />

  </div>
</template>

<script setup>
import BlogList from "../components/BlogList.vue";
import { useGlobalStore } from "../stores/global";

const store = useGlobalStore();
</script>

<style scoped>
.home-page {
  max-width: 900px;
  margin: 2rem auto;
}

.card {
  border-radius: 14px;
}
</style>

