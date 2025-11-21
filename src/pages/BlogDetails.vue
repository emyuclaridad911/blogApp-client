<template>
  <div class="container py-4">

    <!-- Loading State -->
    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-success"></div>
    </div>

    <!-- Blog Not Found -->
    <div v-else-if="!blog">
      <h3 class="text-danger">Blog not found.</h3>
    </div>

    <!-- Blog Content -->
    <div v-else>
      <h1 class="fw-bold">{{ blog.title }}</h1>
      <p class="text-muted mb-1">
        By <strong>{{ blog.author }}</strong>
      </p>
      <p class="text-secondary small">
        Posted: {{ formatDate(blog.createdAt) }}
      </p>

      <div class="mt-3">
        <p class="fs-5">{{ blog.content }}</p>
        <p class="fst-italic text-muted">{{ blog.information }}</p>
      </div>

      <!-- Blog Author/Admin Controls -->
      <div v-if="canEdit" class="mt-4">
        <router-link :to="`/blog/${blog._id}/edit`"
          class="btn btn-warning">
          Edit Blog
        </router-link>
      </div>

      <hr class="my-4" />

      <!-- Comments -->
      <h4 class="fw-bold">Comments</h4>

      <!-- No comments -->
      <p v-if="!blog.comments || blog.comments.length === 0"
         class="text-muted">
        No comments yet.
      </p>

      <!-- Comment List -->
      <div v-for="c in blog.comments" :key="c._id" class="card mb-3 shadow-sm">
        <div class="card-body">

          <!-- Comment header -->
          <p class="text-muted mb-1">
            <strong>{{ c.user }}</strong>
            <span class="ms-2 small text-secondary">
              • {{ formatDate(c.createdAt) }}
            </span>
          </p>

          <!-- Comment text -->
          <p>{{ c.comment }}</p>

          <!-- Admin Delete Button -->
          <button
            v-if="isAdmin"
            class="btn btn-sm btn-outline-danger"
            @click="deleteComment(c._id)"
          >
            Delete Comment
          </button>
        </div>
      </div>

      <hr />

      <!-- Add Comment Section -->
      <div v-if="isLoggedIn" class="mt-4">
        <h5>Add a Comment</h5>

        <textarea
          v-model="newComment"
          class="form-control"
          rows="3"
          placeholder="Write a comment..."
        ></textarea>

        <button
          class="btn btn-success mt-2"
          @click="submitComment"
          :disabled="newComment.trim() === ''"
        >
          Submit Comment
        </button>
      </div>

      <!-- Must log in -->
      <p v-else class="text-muted mt-3">
        You must be logged in to comment.
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useGlobalStore } from "../stores/global";
import { Notyf } from "notyf";

const route = useRoute();
const router = useRouter();
const global = useGlobalStore();
const notyf = new Notyf();

const blog = ref(null);
const loading = ref(true);
const newComment = ref("");

// Logged in?
const isLoggedIn = computed(() => global.isAuthenticated);
// Is admin?
const isAdmin = computed(() => global.user?.isAdmin);
// Can edit? (author or admin)
const canEdit = computed(() => {
  if (!global.user) return false;
  return global.user.username === blog.value?.author || global.user.isAdmin;
});

// Format timestamps
const formatDate = (date) => {
  if (!date) return "";
  return new Date(date).toLocaleString();
};

// Load blog details
const fetchBlog = async () => {
  try {
    loading.value = true;
    const res = await global.fetchBlogById(route.params.id);
    blog.value = res;
  } catch (err) {
    console.error(err);
  } finally {
    loading.value = false;
  }
};

// Add comment
const submitComment = async () => {
  if (!newComment.value.trim()) return;

  try {
    const res = await global.addComment(blog.value._id, newComment.value);

    blog.value = res.blog; // Refresh comments from backend
    newComment.value = "";
    notyf.success("Comment added!");
  } catch (err) {
    notyf.error("Failed to add comment.");
  }
};

// Delete comment (admin only)
const deleteComment = async (commentId) => {
  try {
    await global.deleteComment(blog.value._id, commentId);
    notyf.success("Comment deleted.");

    blog.value.comments = blog.value.comments.filter(
      (c) => c._id !== commentId
    );
  } catch (err) {
    notyf.error("Failed to delete comment.");
  }
};

onMounted(fetchBlog);
</script>

<style scoped>
.card {
  border-radius: 12px;
}
</style>
