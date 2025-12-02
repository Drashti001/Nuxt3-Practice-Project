<template>
  <div>
    <NuxtLink to="/products" class="btn btn-secondary mb-3">← Back</NuxtLink>
    <div v-if="!product" class="text-center text-muted">Loading product...</div>

    <div v-else class="card p-4 shadow">
      <img :src="product.image" class="mx-auto" style="max-width: 250px" />
      <h2 class="mt-3 text-primary">{{ product.title }}</h2>
      <p class="lead">{{ product.description }}</p>
      <h4 class="text-success">${{ product.price }}</h4>
      <p><strong>Category:</strong> {{ product.category }}</p>
    </div>
  </div>
</template>

<script setup>
const route = useRoute();
const { data: product } = await useFetch(
  `https://fakestoreapi.com/products/${route.params.id}`
);
</script>
