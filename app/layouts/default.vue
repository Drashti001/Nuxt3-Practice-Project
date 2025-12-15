<template>
  <div>
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
      <div class="container d-flex justify-content-between align-items-center">
        <h3 class="text-white mb-0">Nuxt Assignment 3</h3>
        <div>
          <NuxtLink to="/" class="text-white mx-2">Home</NuxtLink>
          <NuxtLink to="/products" class="text-white mx-2">Products</NuxtLink>
          <NuxtLink to="/cart" class="text-white mx-2">
            🛒 Cart ({{ cart.totalItems }})
          </NuxtLink>
        </div>
      </div>
    </nav>

    <main class="container my-4">
      <slot />
    </main>

    <footer class="text-center py-3 border-top text-muted">
      © 2025 Nuxt State Management with Pinia
    </footer>
  </div>
</template>

<script setup lang="ts">
import { useCartStore } from "~/stores/cartStore";
const cart = useCartStore();
</script>
