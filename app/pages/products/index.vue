<script setup lang="ts">
import { onMounted } from "vue";
import { useProductStore } from "~/stores/productStore";

const store = useProductStore();

onMounted(() => {
  if (!store.products.length) {
    store.fetchProducts();
  }
});
</script>

<template>
  <div>
    <h2 class="mb-4 text-center fw-bold text-primary">
      Product List ({{ store.productCount }})
    </h2>

    <div v-if="store.loading" class="text-center text-muted py-5">
      Loading products...
    </div>
    <div v-else-if="store.error" class="text-danger text-center">
      {{ store.error }}
    </div>

    <div class="row">
      <div
        v-for="product in store.products"
        :key="product.id"
        class="col-md-4 mb-4"
      >
        <ProductCard :product="product" />
      </div>
    </div>
  </div>
</template>
