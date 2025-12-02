<template>
  <div>
    <header class="p-3 bg-primary text-white">
      <nav class="container d-flex justify-content-between">
        <h3>Nuxt Assignment 2</h3>
        <div>
          <NuxtLink to="/" class="text-white mx-2">Home</NuxtLink>
          <NuxtLink to="/products" class="text-white mx-2">Products</NuxtLink>
        </div>
      </nav>
    </header>

    <main class="container my-5">
      <slot />
    </main>

    <footer class="text-center py-3 border-top text-muted">
      © 2025 Nuxt Practice Project — Dynamic Routing & API Integration
    </footer>
  </div>
</template>

<script setup></script>

<style>
body {
  font-family: "Inter", sans-serif;
}
</style>
