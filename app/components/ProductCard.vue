<template>
  <div class="card h-100 shadow-sm">
    <img
      :src="product.image"
      class="card-img-top p-3"
      style="height: 200px; object-fit: contain"
    />
    <div class="card-body text-center">
      <h5 class="card-title">{{ product.title }}</h5>
      <p class="text-muted">${{ product.price }}</p>
      <NuxtLink :to="`/products/${product.id}`" class="btn btn-primary btn-sm">
        View Details
      </NuxtLink>
    </div>
  </div>
</template>

<script setup>
defineProps(["product"]);
</script>
