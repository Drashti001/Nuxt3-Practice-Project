<script setup lang="ts">
import { useProductStore } from "~/stores/productStore";
import { useCartStore } from "~/stores/cartStore";

const route = useRoute();
const id = Number(route.params.id);

const productStore = useProductStore();
const cart = useCartStore();

let product = computed(() => productStore.getProductById(id));

if (!product.value) {
  const { data } = await useFetch(`https://fakestoreapi.com/products/${id}`);
  product = data;
}

function addToCart() {
  if (product.value) cart.addToCart(product.value);
}
</script>

<template>
  <div class="container my-5">
    <div v-if="product" class="card p-4 shadow-sm">
      <div class="text-center">
        <img
          :src="product.image"
          alt="Product image"
          style="max-width: 250px"
        />
      </div>
      <h3 class="mt-4 text-primary">{{ product.title }}</h3>
      <p class="text-muted">{{ product.description }}</p>
      <h5 class="text-success">${{ product.price }}</h5>
      <p><strong>Category:</strong> {{ product.category }}</p>

      <div class="d-flex gap-2 mt-3">
        <NuxtLink to="/products" class="btn btn-outline-secondary"
          >← Back</NuxtLink
        >
        <button class="btn btn-success" @click="addToCart">Add to Cart</button>
      </div>
    </div>
  </div>
</template>
