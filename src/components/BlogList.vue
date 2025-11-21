<template>
  <div class="blog-list">
    <h2 class="mb-4 text-center py-5">Blogger's Corner</h2>

    <div v-if="loading" class="text-center my-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>

    <div v-else>
      <div v-if="blogs.length === 0" class="alert alert-info text-center">
        No blogs available.
      </div>

      <div v-else class="row g-4">
        <div v-for="blog in blogs" :key="blog._id" class="col-md-6 col-lg-4">
          <div class="card h-100 shadow-sm">
            <div class="card-body d-flex flex-column">
              <h5 class="card-title">{{ blog.title }}</h5>
              <p class="card-text">{{ blog.content.substring(0, 120) }}...</p>
              <small class="text-muted mb-2">
                By {{ blog.author }} | {{ new Date(blog.createdAt).toLocaleDateString() }}
              </small>
              <router-link 
                :to="`/blog/${blog._id}`" 
                class="btn btn-success mt-auto"
              >
                Read More
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useGlobalStore } from "../stores/global";

const global = useGlobalStore();
const blogs = ref([]);
const loading = ref(false);

const loadBlogs = async () => {
  loading.value = true;
  blogs.value = await global.fetchBlogs();
  loading.value = false;
};

onMounted(loadBlogs);
</script>

<style scoped>
.blog-list {
  max-width: 800px;
  margin: 2rem auto;
}

.blog-list h2 {
  text-align: center;
}
.card {
  border-radius: 0.75rem;
}
</style>
