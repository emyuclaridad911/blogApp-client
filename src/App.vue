<template>
  <div id="app">
    <!-- Navbar always visible -->
    <NavbarComponent />

    <!-- Router view renders the current page -->
    <router-view></router-view>
  </div>
</template>

<script setup>
import NavbarComponent from './components/NavbarComponent.vue';
</script>

<style>
/* optional global styles */
</style>
