import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import "notyf/notyf.min.css";
import './style.css';

import { createApp } from 'vue';
import { createPinia } from "pinia";
import App from './App.vue';

import HomePage from "./pages/Home.vue";
import RegisterPage from "./pages/Register.vue";
import LoginPage from "./pages/Login.vue";

import BlogListPage from "./components/BlogList.vue";
import BlogDetailsPage from "./pages/BlogDetails.vue";
import CreateBlogPage from "./pages/CreateBlog.vue";
import EditBlogPage from "./pages/EditBlog.vue";
import MyBlogsPage from "./pages/MyBlogs.vue";

import AdminDashboardPage from "./pages/AdminDashboard.vue";

import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: "/",
            name: "Home",
            component: HomePage,
        },
        {
            path: "/register",
            name: "Register",
            component: RegisterPage,
        },
        {
            path: "/login",
            name: "Login",
            component: LoginPage,
        },
        {
            path: "/blog",
            name: "BlogList",
            component: BlogListPage,
        },
        {
            path: "/blog/create",
            name: "CreateBlog",
            component: CreateBlogPage,
        },
        {
            path: "/blog/:id",
            name: "BlogDetails",
            component: BlogDetailsPage,
        },
        {
            path: "/dashboard",
            name: "AdminDashboard",
            component: AdminDashboardPage,
        },
        {
            path: "/blog/:id/edit",
            name: "EditBlog",
            component: EditBlogPage,
        },
        {
            path: "/my-blogs",
            name: "MyBlogs",
            component: MyBlogsPage,
        }
    ]
});

const app = createApp(App);
app.use(createPinia());
app.use(router);

// Optional: global Notyf instance
import { Notyf } from "notyf";
app.config.globalProperties.$notyf = new Notyf();

app.mount("#app");
