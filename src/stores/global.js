import { defineStore } from "pinia";
import api from "../api";

export const useGlobalStore = defineStore("global", {
  state: () => ({
    token: localStorage.getItem("token") || null,
    user: null,
    isAuthenticated: false,
    blogs: [],
  }),

  getters: {
    isAdmin: (state) => state.user?.isAdmin || false,
  },

  actions: {
    // ===== Auth Actions =====
    async register(username, email, password) {
      try {
        await api.post("/users/register", { username, email, password });
        return true;
      } catch (err) {
        console.error("Registration failed:", err);
        return false;
      }
    },

    async login(email, password) {
      try {
        const res = await api.post("/users/login", { email, password });
        this.token = res.data.access;
        localStorage.setItem("token", this.token);
        await this.getUserDetails();
        return true;
      } catch (err) {
        console.error("Login failed:", err);
        return false;
      }
    },

    async getUserDetails() {
      if (!this.token) return;

      try {
        const res = await api.get("/users/details", {
          headers: { Authorization: `Bearer ${this.token}` },
        });
        this.user = res.data;
        this.isAuthenticated = true;
      } catch (err) {
        console.error("Failed to fetch user details:", err);
        this.logout();
      }
    },

    logout() {
      this.token = null;
      this.user = null;
      this.isAuthenticated = false;
      localStorage.removeItem("token");
    },

    // ===== Blog Actions =====
    async fetchBlogs() {
      try {
        const res = await api.get("/blog");
        this.blogs = res.data;
        return this.blogs;
      } catch (err) {
        console.error("Failed to fetch blogs:", err);
        return [];
      }
    },

    async fetchBlogById(id) {
      try {
        const res = await api.get(`/blog/${id}`);
        return res.data;
      } catch (err) {
        console.error("Failed to fetch blog:", err);
        return null;
      }
    },

    async createBlog(title, content, information) {
      try {
        const res = await api.post("/blog", { title, content, information });
        return res.data;
      } catch (err) {
        console.error("Failed to create blog:", err);
        throw err;
      }
    },

    async addComment(blogId, comment) {
      try {
        const res = await api.post(`/blog/${blogId}/comment`, { comment });
        return res.data;
      } catch (err) {
        console.error("Failed to add comment:", err);
        throw err;
      }
    },

    async deleteComment(blogId, commentId) {
      try {
        const res = await api.delete(`/blog/${blogId}/comment/${commentId}`);
        return res.data;
      } catch (err) {
        console.error("Failed to delete comment:", err);
        throw err;
      }
    },
  },
});
