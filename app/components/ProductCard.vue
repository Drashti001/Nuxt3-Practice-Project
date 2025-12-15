<template>
  <div class="card h-100 shadow-sm border-0">
    <img
      :src="product.image"
      class="card-img-top p-3"
      style="height: 250px; object-fit: contain"
      alt="product"
    />
    <div class="card-body text-center">
      <h6 class="card-title text-dark">{{ product.title }}</h6>
      <p class="text-success fw-bold">${{ product.price }}</p>
      <NuxtLink :to="`/products/${product.id}`" class="btn btn-primary btn-sm">
        View Details
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ product: any }>();
</script>
