<template>
  <div class="container mt-5" v-if="store.token">
    <h3>Create New Blog</h3>

    <form @submit.prevent="submitBlog">
      <div class="mb-3">
        <label class="form-label">Title</label>
        <input type="text" v-model="title" class="form-control" placeholder="Enter title" required />
      </div>

      <div class="mb-3">
        <label class="form-label">Content</label>
        <textarea v-model="content" class="form-control" rows="5" placeholder="Enter content" required></textarea>
      </div>

      <div class="mb-3">
        <label class="form-label">Information (optional)</label>
        <input type="text" v-model="information" class="form-control" placeholder="Extra info" />
      </div>

      <button class="btn btn-success" :disabled="loading">
        {{ loading ? "Creating..." : "Create Blog" }}
      </button>
    </form>

    <div v-if="message" class="alert mt-3" :class="messageClass">{{ message }}</div>
  </div>

  <div v-else class="text-center mt-5">
    <p>Please <router-link to="/login">login</router-link> to create a blog.</p>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useGlobalStore } from "../stores/global";
import api from "../api.js";

const store = useGlobalStore();
const router = useRouter();

const title = ref("");
const content = ref("");
const information = ref("");
const message = ref("");
const messageClass = ref("alert-info");
const loading = ref(false);

const submitBlog = async () => {
  if (!title.value || !content.value) return;

  loading.value = true;
  message.value = "";
  try {
    const res = await api.post("/blog", {
      title: title.value,
      content: content.value,
      information: information.value,
    });

    message.value = "Blog created successfully!";
    messageClass.value = "alert-success";

    // Reset form
    title.value = "";
    content.value = "";
    information.value = "";

    // Redirect to the new blog after short delay
    setTimeout(() => router.push(`/blog/${res.data.blog._id}`), 1000);
  } catch (err) {
    console.error(err);
    message.value = err.response?.data?.message || "Failed to create blog.";
    messageClass.value = "alert-danger";
  } finally {
    loading.value = false;
  }
};
</script>
