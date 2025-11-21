<template>
  <div class="container mt-5" v-if="store.token">
    <h2>My Blogs</h2>
    <div v-if="loading" class="text-center my-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>

    <div v-else>
      <div v-if="myBlogs.length === 0" class="alert alert-info text-center">
        You have not created any blogs yet.
      </div>

      <ul class="list-group">
        <li
          v-for="b in myBlogs"
          :key="b._id"
          class="list-group-item d-flex justify-content-between align-items-center"
        >
          <div>
            <router-link :to="`/blog/${b._id}`" class="fw-bold">{{ b.title }}</router-link>
            <p class="mb-0 text-muted">{{ new Date(b.createdAt).toLocaleDateString() }}</p>
          </div>
          <div>
            <router-link
              :to="`/blog/${b._id}/edit`"
              class="btn btn-sm btn-outline-primary me-2"
              v-if="b.author === store.user?.username"
            >
              Edit
            </router-link>
            <button
              class="btn btn-sm btn-outline-danger"
              @click="deleteBlog(b._id)"
              v-if="b.author === store.user?.username || store.user?.isAdmin"
            >
              Delete
            </button>
          </div>
        </li>
      </ul>
    </div>
  </div>

  <div v-else class="text-center mt-5">
    <p>Please <router-link to="/login">login</router-link> to view your blogs.</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useGlobalStore } from "../stores/global";
import api from "../api.js";
import { useRouter } from "vue-router";

const store = useGlobalStore();
const router = useRouter();
const myBlogs = ref([]);
const loading = ref(false);

const fetchMyBlogs = async () => {
  if (!store.token) return;
  loading.value = true;
  try {
    const res = await api.get("/blog");
    // Filter blogs by the logged-in username
    myBlogs.value = res.data.filter(b => b.author === store.user.username);
  } catch (err) {
    console.error(err);
    myBlogs.value = [];
  } finally {
    loading.value = false;
  }
};

const deleteBlog = async (id) => {
  if (!confirm("Are you sure you want to delete this blog?")) return;
  try {
    await api.delete(`/blog/${id}`, {
      headers: { Authorization: `Bearer ${store.token}` },
    });
    myBlogs.value = myBlogs.value.filter(b => b._id !== id);
  } catch (err) {
    console.error(err);
    alert("You cannot delete this blog.");
  }
};

onMounted(fetchMyBlogs);
</script>

<style scoped>
.container {
  max-width: 800px;
}
</style>
