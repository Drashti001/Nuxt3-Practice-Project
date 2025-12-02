<template>
  <div>
    <h2 class="mb-4 text-primary">Product List</h2>
    <div v-if="!products" class="text-center text-muted">Loading...</div>
    <div class="row">
      <div v-for="product in products" :key="product.id" class="col-md-4 mb-4">
        <ProductCard :product="product" />
      </div>
    </div>
  </div>
</template>

<script setup>
import ProductCard from "~/components/ProductCard.vue";

const { data: products } = await useFetch("https://fakestoreapi.com/products");
</script>
