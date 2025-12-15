<script setup lang="ts">
import { useCartStore } from "~/stores/cartStore";
import { toast } from "vue3-toastify";
import "vue3-toastify/dist/index.css";
const cart = useCartStore();
const handleCheckout = async () => {
  if (!cart.items.length) {
    toast.warn("Your cart is empty!", { position: "top-right" });
    return;
  }

  try {
    const order = {
      products: cart.items.map((p) => ({
        productId: p.id,
        quantity: p.qty,
      })),
      total: cart.totalPrice,
      date: new Date().toISOString(),
    };

    const { data } = await useFetch("https://fakestoreapi.com/carts", {
      method: "POST",
      body: order,
    });

    toast.success('Order placed!'), {
      position: "top-right",
    };

    cart.clearCart();
  } catch (error) {
    toast.error("Checkout failed. Please try again.", {
      position: "top-right",
    });
  }
};
</script>

<template>
  <div class="container my-5">
    <h2 class="text-primary mb-4">
      Your Cart
      <span class="badge bg-success ms-2">{{ cart.totalItems }} items</span>
    </h2>

    <div v-if="!cart.items.length" class="text-muted text-center py-5">
      Your cart is empty.
    </div>

    <div v-else>
      <div
        v-for="item in cart.items"
        :key="item.id"
        class="card mb-3 p-3 shadow-sm"
      >
        <div class="d-flex align-items-center justify-content-between">
          <div class="d-flex align-items-center">
            <img
              :src="item.image"
              alt="Product"
              style="width: 80px; height: 80px; object-fit: contain"
            />
            <div class="ms-3">
              <h6>{{ item.title }}</h6>
              <p class="text-success fw-bold mb-1">${{ item.price }}</p>
            </div>
          </div>

          <div class="d-flex align-items-center">
            <button
              class="btn btn-sm btn-outline-secondary me-2"
              @click="cart.decreaseQty(item.id)"
            >
              −
            </button>
            <span class="fw-bold">{{ item.qty }}</span>
            <button
              class="btn btn-sm btn-outline-secondary ms-2"
              @click="cart.addToCart(item)"
            >
              +
            </button>
          </div>

          <div>
            <p class="fw-bold mb-1">
              ${{ (item.price * item.qty).toFixed(2) }}
            </p>
            <button
              class="btn btn-sm btn-danger"
              @click="cart.removeFromCart(item.id)"
            >
              Remove
            </button>
          </div>
        </div>
      </div>

      <div class="text-end mt-3">
        <h5>Total: ${{ cart.totalPrice }}</h5>
        <button class="btn btn-outline-secondary me-2" @click="cart.clearCart">
          Clear Cart
        </button>
        <button class="btn btn-success" @click="handleCheckout">
          Checkout
        </button>
      </div>
    </div>
  </div>
</template>
