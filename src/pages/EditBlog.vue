<template>
  <div class="container mt-5" v-if="blog">
    <h3>Edit Blog</h3>

    <form @submit.prevent="submitEdit">
      <div class="mb-3">
        <label class="form-label">Title</label>
        <input
          type="text"
          v-model="title"
          class="form-control"
          placeholder="Enter title"
          required
        />
      </div>

      <div class="mb-3">
        <label class="form-label">Content</label>
        <textarea
          v-model="content"
          class="form-control"
          rows="5"
          placeholder="Enter content"
          required
        ></textarea>
      </div>

      <div class="mb-3">
        <label class="form-label">Information (optional)</label>
        <input
          type="text"
          v-model="information"
          class="form-control"
          placeholder="Extra info"
        />
      </div>

      <button class="btn btn-success">Update Blog</button>
      <button class="btn btn-danger ms-2" @click.prevent="deleteBlog">Delete Blog</button>
    </form>

    <div v-if="message" class="alert alert-info mt-3">{{ message }}</div>
  </div>

  <div v-else class="text-center mt-5">Loading blog...</div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useGlobalStore } from "../stores/global";
import api from "../api.js";

const route = useRoute();
const router = useRouter();
const store = useGlobalStore();

const blog = ref(null);
const title = ref("");
const content = ref("");
const information = ref("");
const message = ref("");

const fetchBlog = async () => {
  try {
    const res = await api.get(`/blog/${route.params.id}`);
    blog.value = res.data;

    // Pre-fill form
    title.value = blog.value.title;
    content.value = blog.value.content;
    information.value = blog.value.information || "";
  } catch (err) {
    console.error("Failed to fetch blog:", err);
    message.value = "Error loading blog.";
  }
};

const submitEdit = async () => {
  try {
    await api.put(`/blog/${blog.value._id}`, {
      title: title.value,
      content: content.value,
      information: information.value,
    });
    message.value = "Blog updated successfully!";
    setTimeout(() => router.push(`/blog/${blog.value._id}`), 1000);
  } catch (err) {
    console.error(err);
    message.value = "Failed to update blog.";
  }
};

const deleteBlog = async () => {
  if (!confirm("Are you sure you want to delete this blog?")) return;

  try {
    await api.delete(`/blog/${blog.value._id}`);
    message.value = "Blog deleted successfully!";
    setTimeout(() => router.push("/blog"), 1000);
  } catch (err) {
    console.error(err);
    message.value = "Failed to delete blog.";
  }
};

onMounted(fetchBlog);
</script>
