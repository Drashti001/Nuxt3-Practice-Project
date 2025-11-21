<template>
  <div class="min-vh-100 d-flex flex-column bg-light text-dark">
    <header class="bg-primary text-white py-3">
      <div class="container d-flex justify-content-between align-items-center">
        <h1 class="h3 mb-0">Nuxt Assignment 1</h1>
        <nav>
          <NuxtLink to="/" class="text-white me-3 text-decoration-none"
            >Home</NuxtLink
          >
          <NuxtLink to="/about" class="text-white me-3 text-decoration-none"
            >About</NuxtLink
          >
          <NuxtLink to="/contact" class="text-white text-decoration-none"
            >Contact</NuxtLink
          >
        </nav>
      </div>
    </header>

    <main class="flex-grow-1 container py-5">
      <slot />
    </main>

    <footer class="bg-dark text-white text-center py-3 mt-auto">
      © 2025 Nuxt Practice Project — Bootstrap Powered ✨
    </footer>
  </div>
</template>
