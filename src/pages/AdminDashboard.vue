<template>
  <div class="container mt-5" v-if="store.user && store.user.isAdmin">
    <h2>Admin Dashboard</h2>
    <p>Manage all blogs below:</p>

    <div v-if="loading" class="text-center my-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>

    <div v-else>
      <table class="table table-striped">
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="blog in blogs" :key="blog._id">
            <td>
              <router-link :to="`/blog/${blog._id}`">{{ blog.title }}</router-link>
            </td>
            <td>{{ blog.author }}</td>
            <td>{{ new Date(blog.createdAt).toLocaleDateString() }}</td>
            <td>
              <button
                class="btn btn-danger btn-sm"
                @click="deleteBlog(blog._id)"
              >
                Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>

      <div v-if="blogs.length === 0" class="alert alert-info">
        No blogs available.
      </div>
    </div>
  </div>

  <div v-else class="text-center mt-5">
    <p>You must be an admin to view this page.</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useGlobalStore } from "../stores/global";
import api from "../api.js";
import { Notyf } from "notyf";

const store = useGlobalStore();
const blogs = ref([]);
const loading = ref(false);
const notyf = new Notyf();

const fetchBlogs = async () => {
  loading.value = true;
  try {
    blogs.value = await store.fetchBlogs();
  } catch (err) {
    console.error(err);
    notyf.error("Failed to load blogs.");
  } finally {
    loading.value = false;
  }
};

const deleteBlog = async (blogId) => {
  if (!confirm("Are you sure you want to delete this blog?")) return;

  try {
    await api.delete(`/blog/${blogId}`);
    blogs.value = blogs.value.filter((b) => b._id !== blogId);
    notyf.success("Blog deleted successfully.");
  } catch (err) {
    console.error(err);
    notyf.error("Failed to delete blog.");
  }
};

onMounted(fetchBlogs);
</script>

<style scoped>
h2 {
  margin-bottom: 1.5rem;
}
</style>
